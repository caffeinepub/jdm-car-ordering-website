import { Separator } from '@/components/ui/separator';

interface ImportCostBreakdownProps {
  price: number;
  importFees: number;
}

export default function ImportCostBreakdown({ price, importFees }: ImportCostBreakdownProps) {
  const total = price + importFees;

  return (
    <div className="bg-muted/30 rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">IMPORT COST BREAKDOWN</h2>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Vehicle Price</span>
          <span className="font-medium">${price.toLocaleString('en-US')}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Import Fees</span>
          <span className="font-medium">${importFees.toLocaleString('en-US')}</span>
        </div>
        
        <Separator />
        
        <div className="flex justify-between text-lg">
          <span className="font-bold">Total Estimated Cost</span>
          <span className="font-black text-primary">${total.toLocaleString('en-US')}</span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground mt-4">
        * Import fees include customs, shipping, and documentation. Final costs may vary based on destination.
      </p>
    </div>
  );
}
