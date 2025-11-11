import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { HardDrive, AlertTriangle, Info } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface StorageStatusProps {
  className?: string;
  showDetails?: boolean;
}

export const StorageStatus = ({ className, showDetails = false }: StorageStatusProps) => {
  const [storageInfo, setStorageInfo] = useState<{
    used: number;
    available: number;
    total: number;
    usagePercent: number;
  } | null>(null);

  const updateStorageInfo = () => {
    try {
      // Simple localStorage size calculation
      let totalSize = 0;
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          totalSize += localStorage[key].length + key.length;
        }
      }
      
      // Estimate 5MB quota for localStorage (browsers vary)
      const estimatedQuota = 5 * 1024 * 1024; // 5MB in bytes
      const usagePercent = (totalSize / estimatedQuota) * 100;
      
      setStorageInfo({
        used: totalSize,
        available: estimatedQuota - totalSize,
        total: estimatedQuota,
        usagePercent: Math.min(usagePercent, 100)
      });
    } catch (error) {
      console.error('Erro ao verificar armazenamento:', error);
    }
  };

  useEffect(() => {
    updateStorageInfo();
    
    // Update storage info periodically
    const interval = setInterval(updateStorageInfo, 10000); // Every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getStatusColor = (percent: number): string => {
    if (percent < 60) return 'text-green-600';
    if (percent < 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBadge = (percent: number): { variant: 'default' | 'destructive' | 'secondary'; text: string } => {
    if (percent < 60) return { variant: 'secondary', text: 'Bom' };
    if (percent < 80) return { variant: 'default', text: 'Atenção' };
    return { variant: 'destructive', text: 'Crítico' };
  };

  const clearStorage = () => {
    try {
      // Only clear products data, keep other localStorage items
      const keysToKeep = ['theme', 'user-preferences'];
      const itemsToKeep: { [key: string]: string } = {};
      
      keysToKeep.forEach(key => {
        const value = localStorage.getItem(key);
        if (value) itemsToKeep[key] = value;
      });
      
      localStorage.clear();
      
      // Restore important items
      Object.entries(itemsToKeep).forEach(([key, value]) => {
        localStorage.setItem(key, value);
      });
      
      updateStorageInfo();
      toast({
        title: 'Armazenamento limpo',
        description: 'Os dados dos produtos foram removidos para liberar espaço.'
      });
    } catch (error) {
      toast({
        title: 'Erro ao limpar armazenamento',
        description: 'Não foi possível limpar o armazenamento.',
        variant: 'destructive'
      });
    }
  };

  if (!storageInfo) {
    return showDetails ? (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <HardDrive className="h-4 w-4" />
            Verificando armazenamento...
          </div>
        </CardContent>
      </Card>
    ) : null;
  }

  const statusBadge = getStatusBadge(storageInfo.usagePercent);

  if (!showDetails) {
    // Compact view
    return (
      <div className={`flex items-center gap-2 text-sm ${className || ''}`}>
        <HardDrive className="h-4 w-4" />
        <span>Armazenamento:</span>
        <Badge variant={statusBadge.variant}>{statusBadge.text}</Badge>
        <span className={getStatusColor(storageInfo.usagePercent)}>
          {Math.round(storageInfo.usagePercent)}%
        </span>
      </div>
    );
  }

  // Detailed view
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <HardDrive className="h-5 w-5" />
          Status do Armazenamento
          <Badge variant={statusBadge.variant}>{statusBadge.text}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Usado</span>
            <span>{formatBytes(storageInfo.used)} de {formatBytes(storageInfo.total)}</span>
          </div>
          <Progress 
            value={storageInfo.usagePercent} 
            className="h-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{Math.round(storageInfo.usagePercent)}% utilizado</span>
            <span>{formatBytes(storageInfo.available)} disponível</span>
          </div>
        </div>

        {storageInfo.usagePercent > 80 && (
          <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                Pouco espaço disponível
              </p>
              <p className="text-yellow-700 dark:text-yellow-300">
                Considere remover algumas imagens ou produtos para liberar espaço.
              </p>
            </div>
          </div>
        )}

        <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-700 dark:text-blue-300">
            <p className="mb-2">
              Os dados são armazenados localmente no seu navegador. Imagens grandes consomem mais espaço.
            </p>
            <Button 
              variant="outline" 
              size="sm"
              onClick={clearStorage}
              className="border-blue-300 text-blue-700 hover:bg-blue-100"
            >
              Limpar Dados dos Produtos
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
