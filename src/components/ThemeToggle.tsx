import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <Select value={theme} onValueChange={setTheme}>
      <SelectTrigger className="w-[120px] border-0 bg-secondary hover:bg-secondary/80">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="light">
          <Sun className="mr-2 h-4 w-4" />
          <span>Light</span>
        </SelectItem>
        <SelectItem value="dark">
          <Moon className="mr-2 h-4 w-4" />
          <span>Dark</span>
        </SelectItem>
        <SelectItem value="system">
          <span>System</span>
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default ThemeToggle;

