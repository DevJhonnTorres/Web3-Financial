import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeposit: (amount: number) => void;
}

export default function DepositModal({ isOpen, onClose, onDeposit }: DepositModalProps) {
  const [amount, setAmount] = useState('');
  const [showQR, setShowQR] = useState(false);
  const walletAddress = 'TCpx1TKLhWNRt1pRFP87pbSWauYhwECLKe';

  const handleDeposit = () => {
    const depositAmount = parseFloat(amount);
    if (depositAmount > 0) {
      setShowQR(true);
      onDeposit(depositAmount);
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    toast.success('Address copied!');
  };

  const handleClose = () => {
    setAmount('');
    setShowQR(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-gray-900 border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-white">Deposit USDT</DialogTitle>
        </DialogHeader>
        
        {!showQR ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="amount" className="text-gray-300">Amount (USDT)</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-gray-800 border-gray-600 text-white"
                placeholder="Enter amount"
              />
            </div>
            <Button onClick={handleDeposit} className="w-full bg-blue-600 hover:bg-blue-700">
              Deposit Now
            </Button>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <div className="bg-white p-4 rounded-lg">
              <div className="w-32 h-32 mx-auto bg-gray-200 flex items-center justify-center text-xs">
                QR Code
              </div>
            </div>
            <div>
              <Label className="text-gray-300">Wallet Address:</Label>
              <div className="flex items-center gap-2 mt-1">
                <Input
                  value={walletAddress}
                  readOnly
                  className="bg-gray-800 border-gray-600 text-white text-sm"
                />
                <Button onClick={copyAddress} size="sm" variant="outline">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}