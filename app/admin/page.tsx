"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Shield, Plus, GraduationCap } from "lucide-react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [users, setUsers] = useState<User[]>([]);
  
  const [fname, setFname] = useState("");
  const [femail, setFemail] = useState("");
  const [fpassword, setFpassword] = useState("");
  const [frole, setFrole] = useState("FACULTY");
  const [floading, setFloading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated" || (session?.user && session?.user?.role !== "ADMIN")) {
      router.push("/dashboard");
    } else if (session?.user?.role === "ADMIN") {
      fetchUsers();
    }
  }, [session, status, router]);

  const fetchUsers = async () => {
    const res = await fetch("/api/admin/users");
    if (res.ok) setUsers(await res.json());
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setFloading(true);
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: fname, email: femail, password: fpassword, role: frole })
    });
    if (res.ok) {
      setFname(""); setFemail(""); setFpassword("");
      fetchUsers();
    } else {
      alert("Failed to add user");
    }
    setFloading(false);
  };

  if (status === "loading" || !session) return <p className="p-8 text-center">Loading...</p>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl animate-fade-in-up">
      <div className="flex items-center gap-3 mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Admin User Management</h1>
          <p className="text-slate-500 mt-1">Manage global users and assign platform roles.</p>
        </div>
      </div>

      <div className="space-y-8">
         <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
           <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
             <GraduationCap className="w-5 h-5 text-blue-500" /> Register New User
           </h2>
           <form onSubmit={handleAddUser} className="grid md:grid-cols-5 gap-4 items-end">
             <div>
               <label className="block text-sm text-slate-500 mb-1">Name</label>
               <input required value={fname} onChange={e=>setFname(e.target.value)} className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700" />
             </div>
             <div>
               <label className="block text-sm text-slate-500 mb-1">Email</label>
               <input type="email" required value={femail} onChange={e=>setFemail(e.target.value)} className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700" />
             </div>
             <div>
               <label className="block text-sm text-slate-500 mb-1">Password</label>
               <input type="text" required value={fpassword} onChange={e=>setFpassword(e.target.value)} minLength={6} className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700" />
             </div>
             <div>
               <label className="block text-sm text-slate-500 mb-1">Role</label>
               <select value={frole} onChange={e=>setFrole(e.target.value)} className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-semibold cursor-pointer text-slate-700 dark:text-slate-200">
                  <option value="STUDENT">Student</option>
                  <option value="FACULTY">Faculty</option>
                  <option value="ADMIN">Admin</option>
               </select>
             </div>
             <button disabled={floading} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 h-10 w-full disabled:opacity-50">
               <Plus className="w-5 h-5" /> {floading ? "Adding..." : "Add User"}
             </button>
           </form>
         </div>

         <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
           <table className="w-full text-left">
             <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 text-sm uppercase">
               <tr>
                 <th className="px-6 py-4">Name</th>
                 <th className="px-6 py-4">Email</th>
                 <th className="px-6 py-4">Role</th>
                 <th className="px-6 py-4 text-right">Actions</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
               {users.map((u: User) => (
                 <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                   <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">{u.name}</td>
                   <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{u.email}</td>
                   <td className="px-6 py-4">
                     <select 
                       value={u.role} 
                       disabled={session?.user?.id === u.id}
                       onChange={async (e) => {
                         const newRole = e.target.value;
                         const r = await fetch(`/api/admin/users/${u.id}`, {
                           method: "PATCH",
                           headers: {"Content-Type": "application/json"},
                           body: JSON.stringify({ role: newRole })
                         });
                         if(r.ok) fetchUsers();
                       }}
                       className={`px-3 py-1 rounded-full text-xs font-bold appearance-none outline-none cursor-pointer text-center ${
                         u.role === 'ADMIN' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                         u.role === 'FACULTY' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' :
                         'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                       }`}>
                       <option value="ADMIN">ADMIN</option>
                       <option value="FACULTY">FACULTY</option>
                       <option value="STUDENT">STUDENT</option>
                     </select>
                   </td>
                   <td className="px-6 py-4 text-right">
                      {session?.user?.id !== u.id && (
                        <button 
                          className="text-red-500 hover:text-red-700 bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-lg text-sm font-bold"
                          onClick={async () => {
                            if(confirm(`Delete ${u.name}?`)) {
                              const r = await fetch(`/api/admin/users/${u.id}`, { method: "DELETE" });
                              if(r.ok) fetchUsers();
                            }
                          }}
                        >
                           Delete
                        </button>
                      )}
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
      </div>
    </div>
  );
}
