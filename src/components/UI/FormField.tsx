type Props = {
    label: string;
    error?: string;
    children: React.ReactNode;
  };
  
  export default function FormField({ label, error, children }: Props) {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-muted-foreground">
          {label}
        </label>
  
        {children}
  
        {error && (
          <p className="text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }