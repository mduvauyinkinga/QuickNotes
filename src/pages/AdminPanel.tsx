import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { AdminModuleCode, AdminYear, Note } from '@/types';
import { GraduationCap, ArrowLeft, Plus, Trash2, Save, Edit3, ScrollText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const AdminPanel = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saved, setSaved] = useState(false);
  const [moduleCodes, setModuleCodes] = useState<AdminModuleCode[]>([]);
  const [years, setYears] = useState<AdminYear[]>([]);
  const [newModuleCode, setNewModuleCode] = useState('');
  const [newModuleName, setNewModuleName] = useState('');
  const [newModuleDesc, setNewModuleDesc] = useState('');
  const [newYear, setNewYear] = useState('');
  const [editingModule, setEditingModule] = useState<AdminModuleCode | null>(null);
  const [editingYear, setEditingYear] = useState<AdminYear | null>(null);

  useEffect(() => {
    const savedNotes = localStorage.getItem('quicknotes_admin_notes');
    if (savedNotes) setNotes(JSON.parse(savedNotes));

    const savedModules = localStorage.getItem('quicknotes_module_codes');
    if (savedModules) setModuleCodes(JSON.parse(savedModules));

    const savedYears = localStorage.getItem('quicknotes_years');
    if (savedYears) setYears(JSON.parse(savedYears));
  }, []);

  if (!user || user.role !== 'admin') return null;

  const handleSaveNote = () => {
    if (!title.trim() || !content.trim()) return;
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...notes, newNote];
    setNotes(updated);
    localStorage.setItem('quicknotes_admin_notes', JSON.stringify(updated));
    setTitle('');
    setContent('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    localStorage.setItem('quicknotes_admin_notes', JSON.stringify(updated));
  };

    const handleAddModuleCode = () => {
      if (!newModuleCode.trim() || !newModuleName.trim()) return;
      const codeNum = newModuleCode.toUpperCase().match(/(\\d+)/)?.[1] || '';
      const autoYearId = years.find(y => y.year.toString() === codeNum[0])?.id || '';
      const newCode: AdminModuleCode = {
        id: crypto.randomUUID(),
        code: newModuleCode.trim().toUpperCase(),
        name: newModuleName.trim(),
        description: newModuleDesc.trim() || '',
        yearId: autoYearId || newYear || '',
      };
      const updated = [...moduleCodes, newCode];
      setModuleCodes(updated);
      localStorage.setItem('quicknotes_module_codes', JSON.stringify(updated));
      setNewModuleCode('');
      setNewModuleName('');
      setNewModuleDesc('');
      setNewYear('');
    };

  const handleAddYear = () => {
    if (!newYear.trim()) return;
    const newY: AdminYear = {
      id: crypto.randomUUID(),
      year: parseInt(newYear),
      status: 'active' as const,
    };
    const updated = [...years, newY];
    setYears(updated);
    localStorage.setItem('quicknotes_years', JSON.stringify(updated));
    setNewYear('');
  };

  const handleDeleteYear = (id: string) => {
    const updated = years.filter((y) => y.id !== id);
    setYears(updated);
    localStorage.setItem('quicknotes_years', JSON.stringify(updated));
    // Move modules to no year
    const updatedModules = moduleCodes.map((m) => m.yearId === id ? { ...m, yearId: '' } : m);
    setModuleCodes(updatedModules);
    localStorage.setItem('quicknotes_module_codes', JSON.stringify(updatedModules));
  };

  const startEditYear = (year: AdminYear) => {
    setEditingYear(year);
    setNewYear(year.year.toString());
  };

  const saveEditYear = () => {
    if (!editingYear || !newYear.trim()) return;
    const updated = years.map((y) => 
      y.id === editingYear.id 
        ? { ...y, year: parseInt(newYear) }
        : y
    );
    setYears(updated);
    localStorage.setItem('quicknotes_years', JSON.stringify(updated));
    setEditingYear(null);
    setNewYear('');
  };

  const handleDeleteModuleCode = (id: string) => {
    const updated = moduleCodes.filter((m) => m.id !== id);
    setModuleCodes(updated);
    localStorage.setItem('quicknotes_module_codes', JSON.stringify(updated));
  };

  const startEditModule = (module: AdminModuleCode) => {
    setEditingModule(module);
    setNewModuleCode(module.code);
    setNewModuleName(module.name);
    setNewModuleDesc(module.description);
    setNewYear(module.yearId || '');
  };

  const saveEditModule = () => {
    if (!editingModule || !newModuleCode.trim() || !newModuleName.trim()) return;
    const updated = moduleCodes.map((m) => 
      m.id === editingModule.id 
        ? { ...m, code: newModuleCode.trim().toUpperCase(), name: newModuleName.trim(), description: newModuleDesc.trim() || '', yearId: newYear || editingModule.yearId }
        : m
    );
    setModuleCodes(updated);
    localStorage.setItem('quicknotes_module_codes', JSON.stringify(updated));
    setEditingModule(null);
    setNewModuleCode('');
    setNewModuleName('');
    setNewModuleDesc('');
    setNewYear('');
  };

  return (
    <div className="min-h-screen gradient-dark">
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-primary" />
            <h1 className="text-lg font-display font-bold text-foreground">Admin Panel</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Module Codes Table */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
            <ScrollText className="h-5 w-5 text-primary" /> Years ({years.length})
          </h2>
          
          {/* Add New Year */}
          <div className="flex gap-2 mb-6">
            <Input 
              value={newYear} 
              onChange={(e) => setNewYear(e.target.value)} 
              placeholder="Year (e.g. 1)"
              className="w-24 bg-card border-border"
            />
            <Button onClick={handleAddYear} className="gradient-gold text-primary-foreground border-0">
              <Plus className="h-4 w-4 mr-2" /> Add Year
            </Button>
            {editingYear && (
              <Button onClick={saveEditYear} variant="secondary">
                <Save className="h-4 w-4 mr-2" /> Save
              </Button>
            )}
          </div>

          {/* Years Table */}
          <ScrollArea className="w-full h-32 mb-8 border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Year</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {years.map((year) => (
                  <TableRow key={year.id}>
                    <TableCell>{year.year}</TableCell>
                    <TableCell>{year.status}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" onClick={() => startEditYear(year)} className="h-8 w-8 p-0 mr-1">
                        <Edit3 className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteYear(year.id)} className="h-8 w-8 p-0 text-destructive">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>

          <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
            <ScrollText className="h-5 w-5 text-primary" /> Module Codes ({moduleCodes.length})
          </h2>
          
          {/* Add New Module Code */}
          <div className="grid md:grid-cols-3 gap-4 mb-6 p-4 bg-secondary/50 rounded-lg">
            <Input 
              value={newModuleCode} 
              onChange={(e) => setNewModuleCode(e.target.value)} 
              placeholder="Module Code (e.g. CS101)"
              className="bg-card border-border"
            />
            <Input 
              value={newModuleName} 
              onChange={(e) => setNewModuleName(e.target.value)} 
              placeholder="Module Name"
              className="bg-card border-border"
            />
            <Input 
              value={newModuleDesc} 
              onChange={(e) => setNewModuleDesc(e.target.value)} 
              placeholder="Description"
              className="bg-card border-border"
            />
            <Select value={newYear || ''} onValueChange={setNewYear}>
              <SelectTrigger className="bg-card border-border">
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent>
                {years.map((y) => (
                  <SelectItem key={y.id} value={y.id}>{y.year} ({y.status})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAddModuleCode} className="gradient-gold text-primary-foreground border-0">
              <Plus className="h-4 w-4 mr-2" /> Add Module Code
            </Button>
            {editingModule && (
              <Button onClick={saveEditModule} variant="secondary">
                <Save className="h-4 w-4 mr-2" /> Save Edit
              </Button>
            )}
          </div>

          {/* Scrollable Table */}
          <ScrollArea className="w-full h-64 mt-6 border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="w-[150px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {moduleCodes.map((module) => (
                  <TableRow key={module.id}>
                    <TableCell>{module.code}</TableCell>
                    <TableCell>{module.name}</TableCell>
              <TableCell className="max-w-[200px] truncate">{module.description}</TableCell>
                    <TableCell>{years.find(y => y.id === module.yearId)?.year || 'No year'}</TableCell>
                    <TableCell>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => startEditModule(module)}
                        className="h-8 w-8 p-0 mr-1"
                      >
                        <Edit3 className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleDeleteModuleCode(module.id)}
                        className="h-8 w-8 p-0 text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>

        {/* Admin Notes */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-xl font-display font-bold text-foreground mb-6">Admin Notes ({notes.length})</h2>
          
          <div className="space-y-2">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title" className="bg-card border-border" />
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Note content..." rows={4} className="bg-card border-border resize-none" />
            <Button onClick={handleSaveNote} className="gradient-gold text-primary-foreground border-0 w-full">
              <Save className="h-4 w-4 mr-2" /> {saved ? 'Saved! ✓' : 'Save Note'}
            </Button>
          </div>

          {notes.map((note) => (
            <div key={note.id} className="glass-card mt-4 p-4 rounded-lg">
              <h3 className="font-semibold">{note.title}</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{note.content}</p>
              <Button variant="ghost" size="sm" onClick={() => handleDeleteNote(note.id)} className="mt-2 text-destructive">
                <Trash2 className="h-4 w-4 mr-1" /> Delete
              </Button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;

