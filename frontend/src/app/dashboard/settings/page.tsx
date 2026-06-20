"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Building2, Bell, Bot, Plug, CheckCircle2, ShieldAlert, Trash2, X } from 'lucide-react';

export default function SettingsPage() {
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  
  const [accounts, setAccounts] = useState([
    { id: 1, email: 'agency@bb.com', locations: 42, status: 'Connected' },
    { id: 2, email: 'ops@northside.io', locations: 8, status: 'Connected' },
    { id: 3, email: 'marketing@saffron.co', locations: 12, status: 'Reconnect needed' },
  ]);

  const handleConnect = () => {
    if (newEmail.trim()) {
      setAccounts([...accounts, {
        id: Date.now(),
        email: newEmail,
        locations: 0,
        status: 'Connected'
      }]);
      setIsConnectModalOpen(false);
      setNewEmail('');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl relative">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Settings</h1>
        <p className="text-gray-500">Manage your profile, integrations, and preferences.</p>
      </div>

      <Tabs defaultValue="organization" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-6 bg-gray-50/50 border border-gray-100 p-1 rounded-xl h-12">
          <TabsTrigger value="profile" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Profile</TabsTrigger>
          <TabsTrigger value="organization" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Organization</TabsTrigger>
          <TabsTrigger value="integrations" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Integrations</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Notifications</TabsTrigger>
          <TabsTrigger value="ai" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">AI Preferences</TabsTrigger>
        </TabsList>
        
        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-6 mt-0">
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Building2 className="w-5 h-5 text-gray-400" /> Account Details</CardTitle>
              <CardDescription>Update your personal and agency account information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <Input defaultValue="Rahul" className="border-gray-200" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <Input defaultValue="Sharma" className="border-gray-200" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <Input defaultValue="rahul@localseopro.com" disabled className="bg-gray-50 border-gray-200 text-gray-500" />
              </div>
              <Button className="mt-4 bg-blue-600 hover:bg-blue-700">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Organization Tab */}
        <TabsContent value="organization" className="space-y-6 mt-0">
          {/* Organization Card */}
          <Card className="border border-gray-200 shadow-sm overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <CardTitle className="text-lg text-gray-900">Organization</CardTitle>
                  <CardDescription>Your agency or business workspace</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 pb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.08em]">Organization Name</label>
                  <Input defaultValue="Rivera Digital Agency" className="border-gray-200 focus-visible:ring-blue-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.08em]">Workspace URL</label>
                  <Input defaultValue="rivera.smm.app" className="border-gray-200 focus-visible:ring-blue-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.08em]">Timezone</label>
                  <Input defaultValue="America/Los_Angeles" className="border-gray-200 focus-visible:ring-blue-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.08em]">Default Language</label>
                  <Input defaultValue="English (US)" className="border-gray-200 focus-visible:ring-blue-500" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50/50 py-4 px-6">
              <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-100">Reset</Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Save changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Integrations (Updated with requested designs) */}
        <TabsContent value="integrations" className="space-y-6 mt-0">

          {/* Connected Google Accounts Card */}
          <Card className="border border-gray-200 shadow-sm overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Plug className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <CardTitle className="text-lg text-gray-900">Connected Google accounts</CardTitle>
                  <CardDescription>Manage OAuth connections to Google Business Profile</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pb-6">
              <div className="rounded-xl border border-gray-200 divide-y divide-gray-200 overflow-hidden">
                {accounts.map((acc) => (
                  <div key={acc.id} className="flex items-center justify-between p-4 bg-white hover:bg-gray-50/50 transition-colors">
                    <div>
                      <h4 className="text-[14px] font-bold text-gray-900">{acc.email}</h4>
                      <p className="text-[13px] text-gray-500 mt-0.5">{acc.locations} locations</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {acc.status === 'Connected' ? (
                        <span className="text-[13px] font-semibold text-emerald-600 px-2.5 py-1 bg-emerald-50 rounded-md">Connected</span>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className="text-[13px] font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">Reconnect needed</span>
                          <Button variant="outline" size="sm" className="border-gray-200 text-gray-900 hover:bg-gray-100">Reconnect</Button>
                        </div>
                      )}
                      <button 
                        onClick={() => setAccounts(accounts.filter(a => a.id !== acc.id))}
                        className="text-gray-400 hover:text-red-600 transition-colors ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <Button 
                variant="outline" 
                onClick={() => setIsConnectModalOpen(true)}
                className="mt-4 border-gray-200 text-gray-900 hover:bg-gray-50 font-medium"
              >
                + Connect Google account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6 mt-0">
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Bell className="w-5 h-5 text-gray-400" /> Alert Preferences</CardTitle>
              <CardDescription>Choose what you want to be notified about.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {['New Reviews', 'Negative Review Alerts (1 & 2 stars)', 'New Messages', 'Weekly Analytics Report'].map((item, i) => (
               <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <span className="text-sm font-medium text-gray-700">{item}</span>
                  <div className={`w-11 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors ${i !== 3 ? 'bg-blue-600' : 'bg-gray-200'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${i !== 3 ? 'translate-x-5' : 'translate-x-0'}`}></div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Preferences */}
        <TabsContent value="ai" className="space-y-6 mt-0">
          <Card className="border border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Bot className="w-5 h-5 text-gray-400" /> AI Autopilot</CardTitle>
              <CardDescription>Configure how the AI handles your customer interactions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-900 text-sm">Review Replies Setting</h4>
                  <p className="text-amber-700 text-xs mt-1">Currently set to "Draft Only". AI will write replies but wait for your approval before posting to Google.</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-900">AI Tone of Voice</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Professional', 'Friendly', 'Empathetic'].map((tone, i) => (
                    <div key={tone} className={`border rounded-lg p-3 text-center cursor-pointer text-sm font-medium transition-colors ${i === 1 ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                      {tone}
                    </div>
                  ))}
                </div>
              </div>
              
              <Button className="bg-blue-600 hover:bg-blue-700">Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Connect Modal */}
      {isConnectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-[440px] overflow-hidden border border-gray-200 animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Connect Google account</h3>
                  <p className="text-[13px] text-gray-500 mt-1">Simulated OAuth — enter the Google email to add it.</p>
                </div>
                <button onClick={() => setIsConnectModalOpen(false)} className="text-gray-400 hover:text-gray-700 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mt-5">
                <Input 
                  placeholder="you@gmail.com" 
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="border-gray-300 focus-visible:ring-blue-500 focus-visible:border-blue-500 text-gray-900 h-11"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleConnect()}
                />
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsConnectModalOpen(false)} className="border-gray-200 text-gray-700 hover:bg-gray-50">Cancel</Button>
                <Button onClick={handleConnect} className="bg-blue-600 hover:bg-blue-700 text-white">Connect</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
