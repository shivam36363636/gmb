"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { UserPlus, Trash2, X } from 'lucide-react';
import { Select } from '@/components/shared/Select';

const ROLE_OPTIONS = [
  { label: 'Admin', value: 'Admin' },
  { label: 'Manager', value: 'Manager' },
  { label: 'Client', value: 'Client' },
  { label: 'Viewer', value: 'Viewer' }
];

const initialTeamMembers = [
  { id: 1, name: 'Karan Mehra', email: 'karan@smilecare.com', role: 'Owner', status: 'active' },
  { id: 2, name: 'Neha Singh', email: 'neha.manager@smilecare.com', role: 'Manager', status: 'active' },
  { id: 3, name: 'Ritesh Desai', email: 'ritesh.marketing@gmail.com', role: 'Viewer', status: 'invited' },
];

function InviteMemberDialog({ isOpen, onClose, onInvite }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Manager");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-[400px] relative animate-in zoom-in-95 duration-200 overflow-hidden" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-1 rounded-md transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        
        <div className="p-6">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Invite member</h2>
            <p className="text-gray-500 text-[14px]">They'll get an email to join your workspace.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-gray-900">Full name</label>
              <input 
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg p-2.5 text-[14px] text-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 shadow-sm transition-shadow"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-gray-900">Email</label>
              <input 
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg p-2.5 text-[14px] text-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 shadow-sm transition-shadow"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-gray-900">Role</label>
              <Select 
                options={ROLE_OPTIONS}
                value={role}
                onChange={setRole}
              />
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-3">
            <Button 
              variant="outline"
              onClick={onClose}
              className="border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold px-5 h-10"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => onInvite({ name, email, role })}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 h-10 shadow-sm"
            >
              Send invite
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TeamPage() {
  const [members, setMembers] = useState(initialTeamMembers);
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const handleRoleChange = (id: number, newRole: string) => {
    setMembers(members.map(m => m.id === id ? { ...m, role: newRole } : m));
  };

  const handleInvite = (data: any) => {
    if (data.name && data.email) {
      setMembers([...members, {
        id: Date.now(),
        name: data.name,
        email: data.email,
        role: data.role,
        status: 'invited'
      }]);
      setIsInviteOpen(false);
    }
  };

  const handleDelete = (id: number) => {
    setMembers(members.filter(m => m.id !== id));
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Team Management</h1>
          <p className="text-gray-500">Manage access and roles for your agency and staff.</p>
        </div>
        <Button 
          onClick={() => setIsInviteOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-10 px-4"
        >
          <UserPlus className="w-4 h-4" /> Invite Member
        </Button>
      </div>

      <Card className="border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-medium w-[40%]">Team Member</th>
                <th className="px-6 py-4 font-medium w-[30%]">Role</th>
                <th className="px-6 py-4 font-medium w-[20%]">Status</th>
                <th className="px-6 py-4 font-medium text-right w-[10%]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {members.map((member) => (
                <tr key={member.id} className="bg-white hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-gray-200">
                        <AvatarFallback className="bg-blue-50 text-blue-700 font-bold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-gray-900 text-[14px]">{member.name}</div>
                        <div className="text-gray-500 text-[13px] mt-0.5">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {member.role === 'Owner' ? (
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-[13px] font-bold bg-blue-50 text-blue-700">
                        Owner
                      </span>
                    ) : (
                      <Select 
                        options={ROLE_OPTIONS}
                        value={member.role}
                        onChange={(newRole) => handleRoleChange(member.id, newRole)}
                        className="w-[130px]"
                      />
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {member.status === 'active' ? (
                      <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50 px-2 py-0.5 shadow-none font-semibold">Active</Badge>
                    ) : (
                      <Badge variant="outline" className="text-amber-700 border-amber-200 bg-amber-50 px-2 py-0.5 shadow-none font-semibold">Pending Invite</Badge>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    {member.role !== 'Owner' && (
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(member.id)}
                        className="text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <InviteMemberDialog 
        isOpen={isInviteOpen} 
        onClose={() => setIsInviteOpen(false)} 
        onInvite={handleInvite}
      />
    </div>
  );
}
