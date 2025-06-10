import { useState, useEffect } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function Profile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [userData, setUserData] = useState<any>(null);
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    card_holder_name: '',
    card_number: '',
    card_expiry: '',
    card_cvv: ''
  });

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('id', user?.id)
      .single();
    if (data) {
      setUserData(data);
      setFormData({
        full_name: data.full_name || '',
        phone: data.phone || '',
        card_holder_name: data.card_holder_name || '',
        card_number: data.card_number || '',
        card_expiry: data.card_expiry || '',
        card_cvv: data.card_cvv || ''
      });
    }
  };

  const handleSave = async () => {
    if (!user) return;
    
    const { error } = await supabase
      .from('users')
      .update(formData)
      .eq('id', user.id);
    
    if (error) {
      toast({ title: 'Error', description: 'Failed to update profile', variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Profile updated successfully' });
      fetchUserData();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Profile</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-white">Email</Label>
                <Input value={user?.email || ''} disabled className="bg-gray-800 border-gray-600" />
              </div>
              <div>
                <Label className="text-white">Full Name</Label>
                <Input 
                  value={formData.full_name}
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                  className="bg-gray-800 border-gray-600 text-white"
                />
              </div>
              <div>
                <Label className="text-white">Phone</Label>
                <Input 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="bg-gray-800 border-gray-600 text-white"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-white">Cardholder Name</Label>
                <Input 
                  value={formData.card_holder_name}
                  onChange={(e) => setFormData({...formData, card_holder_name: e.target.value})}
                  className="bg-gray-800 border-gray-600 text-white"
                />
              </div>
              <div>
                <Label className="text-white">Card Number</Label>
                <Input 
                  value={formData.card_number}
                  onChange={(e) => setFormData({...formData, card_number: e.target.value})}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="**** **** **** ****"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">Expiry Date</Label>
                  <Input 
                    value={formData.card_expiry}
                    onChange={(e) => setFormData({...formData, card_expiry: e.target.value})}
                    className="bg-gray-800 border-gray-600 text-white"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <Label className="text-white">CVV</Label>
                  <Input 
                    value={formData.card_cvv}
                    onChange={(e) => setFormData({...formData, card_cvv: e.target.value})}
                    className="bg-gray-800 border-gray-600 text-white"
                    placeholder="***"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Card className="bg-gray-900/50 border-gray-700">
            <CardHeader>
              <CardTitle>Account Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    ${(userData?.balance || 0).toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-400">Current Balance</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">
                    ${(userData?.total_invested || 0).toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-400">Total Invested</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    ${((userData?.balance || 0) * 0.1).toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-400">Monthly Return (10%)</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 px-8">
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}