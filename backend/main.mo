import Int "mo:core/Int";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";
import Random "mo:core/Random";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  public type Car = {
    id : Text;
    make : Text;
    model : Text;
    year : Nat;
    vin : Text;
    mileage : Float;
    price : Float;
    location : Text;
    conditionGrade : Nat;
    images : [Storage.ExternalBlob];
    engine : Text;
    transmission : Text;
    drivetrain : Text;
    exteriorColor : Text;
    interiorColor : Text;
    importFees : Float;
  };

  public type BuyerInfo = {
    name : Text;
    email : Text;
    phone : Text;
    shippingAddress : Text;
  };

  public type OrderStatus = {
    #pending;
    #confirmed;
    #inTransit;
    #delivered;
  };

  public type Order = {
    id : Text;
    carId : Text;
    buyerInfo : BuyerInfo;
    status : OrderStatus;
    orderDate : Int;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
    shippingAddress : Text;
  };

  module Car {
    public func filterByMake(make : ?Text, cars : Map.Map<Text, Car>) : Map.Map<Text, Car> {
      switch (make) {
        case (null) { cars };
        case (?m) {
          cars.filter(
            func(_, car) {
              car.make.contains(#text m)
            }
          );
        };
      };
    };

    public func filterByModel(model : ?Text, cars : Map.Map<Text, Car>) : Map.Map<Text, Car> {
      switch (model) {
        case (null) { cars };
        case (?m) {
          cars.filter(
            func(_, car) {
              car.model.contains(#text m)
            }
          );
        };
      };
    };

    public func filterByYearRange(yearRange : ?(Nat, Nat), cars : Map.Map<Text, Car>) : Map.Map<Text, Car> {
      switch (yearRange) {
        case (null) { cars };
        case (?(min, max)) {
          cars.filter(
            func(_, car) {
              car.year >= min and car.year <= max;
            }
          );
        };
      };
    };

    public func filterByPriceRange(priceRange : ?(Float, Float), cars : Map.Map<Text, Car>) : Map.Map<Text, Car> {
      switch (priceRange) {
        case (null) { cars };
        case (?(min, max)) {
          cars.filter(
            func(_, car) {
              car.price >= min and car.price <= max;
            }
          );
        };
      };
    };
  };

  let cars = Map.empty<Text, Car>();
  let orders = Map.empty<Text, Order>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Car Browsing (Public access - no authorization needed)
  public query ({ caller }) func getCar(id : Text) : async ?Car {
    cars.get(id);
  };

  public query ({ caller }) func searchCars(
    make : ?Text,
    model : ?Text,
    yearRange : ?(Nat, Nat),
    priceRange : ?(Float, Float),
  ) : async [Car] {
    let filteredCarsByMake = Car.filterByMake(make, cars);
    let filteredCarsByModel = Car.filterByModel(model, filteredCarsByMake);
    let filteredCarsByYear = Car.filterByYearRange(yearRange, filteredCarsByModel);
    let filteredCarsByPrice = Car.filterByPriceRange(priceRange, filteredCarsByYear);
    filteredCarsByPrice.values().toArray();
  };

  public query ({ caller }) func getAllCars() : async [Car] {
    cars.values().toArray();
  };

  // Order Placement (User-only)
  public shared ({ caller }) func placeOrder(carId : Text, buyerInfo : BuyerInfo) : async Order {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can place orders");
    };
    switch (cars.get(carId)) {
      case (null) { Runtime.trap("Car not found") };
      case (?_) { /* continue */ };
    };
    let rng = Random.crypto();
    let orderId = await* rng.nat64();
    let order : Order = {
      id = orderId.toText();
      carId;
      buyerInfo;
      status = #pending;
      orderDate = Time.now();
    };
    orders.add(order.id, order);
    order;
  };

  // Order Management (Admin-only)
  public query ({ caller }) func getOrdersByStatus(status : OrderStatus) : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view orders");
    };
    let filteredOrders = orders.values().filter(func(order) { order.status == status });
    filteredOrders.toArray();
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view orders");
    };
    orders.values().toArray();
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Text, status : OrderStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    let order = switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?o) { o };
    };
    let updatedOrder : Order = {
      id = order.id;
      carId = order.carId;
      buyerInfo = order.buyerInfo;
      status;
      orderDate = order.orderDate;
    };
    orders.add(orderId, updatedOrder);
  };

  // Car Inventory Management (Admin-only)
  public shared ({ caller }) func addCar(car : Car) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add cars");
    };
    cars.add(car.id, car);
  };

  public shared ({ caller }) func updateCar(car : Car) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update cars");
    };
    cars.add(car.id, car);
  };

  public shared ({ caller }) func deleteCar(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete cars");
    };
    cars.remove(id);
  };
};
