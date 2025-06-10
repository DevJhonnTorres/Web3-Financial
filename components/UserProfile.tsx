import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Wallet, TrendingUp, DollarSign, Activity } from 'lucide-react';
import DepositModal from './DepositModal';

interface UserProfileProps {
  balance: number;
  totalInvested: number;
  onDeposit: (amount: number) => void;
}

export default function UserProfile({ balance, totalInvested, onDeposit }: UserProfileProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const monthlyReturn = 10;
  const profitLoss = balance - totalInvested;
  const transactions = Math.floor(totalInvested / 100) + 5;
  
  const getUserLevel = () => {
    if (totalInvested >= 10000) return { level: 'VIP', color: 'bg-purple-600' };
    if (totalInvested >= 1000) return { level: 'Investor', color: 'bg-blue-600' };
    return { level: 'Basic', color: 'bg-gray-600' };
  };

  const userLevel = getUserLevel();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="relative inline-block">
          <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
            U
          </div>
          <Badge className={`absolute -bottom-2 -right-2 ${userLevel.color}`}>
            {userLevel.level}
          </Badge>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Your Portfolio</h2>
      </div>

      <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            USDT Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-400 mb-4">
            ${balance.toLocaleString()}
          </div>
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Deposit USDT
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-300 mb-1">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">Total Invested</span>
            </div>
            <div className="text-xl font-bold text-white">
              ${totalInvested.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-300 mb-1">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">Monthly Return</span>
            </div>
            <div className="text-xl font-bold text-green-400">
              {monthlyReturn}%
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-300 mb-1">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">P&L</span>
            </div>
            <div className={`text-xl font-bold ${profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ${profitLoss.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-gray-300 mb-1">
              <Activity className="h-4 w-4" />
              <span className="text-sm">Transactions</span>
            </div>
            <div className="text-xl font-bold text-white">
              {transactions}
            </div>
          </CardContent>
        </Card>
      </div>

      <DepositModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onDeposit={onDeposit}
      />
    </div>
  );
}