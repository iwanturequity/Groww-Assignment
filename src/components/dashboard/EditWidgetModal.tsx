'use client';

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { CheckCircle, AlertCircle, X, Search } from 'lucide-react';
import { apiClient } from '@/lib/apiClient';
import { extractFields } from '@/lib/dataUtils';
import { useWidgetStore, Widget } from '@/store/widgetStore';

interface EditWidgetModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  widget: Widget | null;
}

interface FieldInfo {
  path: string;
  type: string;
  value: unknown;
}

function getUniqueKey(field: FieldInfo, idx: number) {
  return `${field.path}__${field.type}__${idx}`;
}

export function EditWidgetModal({ open, onOpenChange, widget }: EditWidgetModalProps) {
  const { updateWidget } = useWidgetStore();
  
  const [widgetName, setWidgetName] = useState('');
  const [apiUrl, setApiUrl] = useState('');
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [displayMode, setDisplayMode] = useState<'card' | 'table' | 'chart'>('card');
  
  const [isTestingApi, setIsTestingApi] = useState(false);
  const [apiTestResult, setApiTestResult] = useState<{
    success: boolean;
    message: string;
    fields: FieldInfo[];
    rawData?: unknown;
  } | null>(null);
  
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [fieldSearch, setFieldSearch] = useState('');
  const [showArraysOnly, setShowArraysOnly] = useState(false);
  const [currentTab, setCurrentTab] = useState('configure');

  // Initialize form when widget changes
  useEffect(() => {
    if (widget) {
      setWidgetName(widget.name);
      setApiUrl(widget.apiUrl);
      setRefreshInterval(widget.refreshInterval);
      setDisplayMode(widget.type);
      setSelectedFields(widget.selectedFields);
      setApiTestResult(null);
      setFieldSearch('');
      setCurrentTab('configure');
    }
  }, [widget]);

  const handleTestApi = async () => {
    if (!apiUrl) return;
    
    setIsTestingApi(true);
    setApiTestResult(null);
    
    try {
      const response = await apiClient.fetch({
        url: apiUrl
      });
      
      const fields = extractFields(response.data);
      
      setApiTestResult({
        success: true,
        message: `API connection successful! ${fields.length} fields found.`,
        fields: fields.map(field => ({
          path: field.path,
          type: field.type,
          value: field.value
        })),
        rawData: response.data
      });
      
      // Switch to field selection tab
      setCurrentTab('fields');
      
    } catch (error) {
      setApiTestResult({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to connect to API',
        fields: []
      });
    } finally {
      setIsTestingApi(false);
    }
  };

  const toggleFieldSelection = (fieldPath: string) => {
    setSelectedFields(prev => 
      prev.includes(fieldPath) 
        ? prev.filter(f => f !== fieldPath)
        : [...prev, fieldPath]
    );
  };

  const removeSelectedField = (fieldPath: string) => {
    setSelectedFields(prev => prev.filter(f => f !== fieldPath));
  };

  const handleSubmit = () => {
    if (!widget || !widgetName || !apiUrl || selectedFields.length === 0) return;
    
    updateWidget(widget.id, {
      name: widgetName,
      type: displayMode,
      apiUrl: apiUrl,
      selectedFields,
      refreshInterval,
    });
    
    onOpenChange(false);
  };

  const filteredFields = apiTestResult?.fields.filter(field => {
    const matchesSearch = !fieldSearch || field.path.toLowerCase().includes(fieldSearch.toLowerCase());
    const matchesArrayFilter = !showArraysOnly || field.type === 'array';
    return matchesSearch && matchesArrayFilter;
  }) || [];

  const handleClose = () => {
    onOpenChange(false);
  };

  if (!widget) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Edit Widget: {widget.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="overflow-y-auto max-h-[70vh] pr-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Widget Name & Display Mode */}
            <div className="space-y-2">
              <Label htmlFor="edit-widget-name" className="text-sm font-semibold">Widget Name</Label>
              <Input
                id="edit-widget-name"
                placeholder="e.g., Bitcoin Price, Stock Portfolio"
                value={widgetName}
                onChange={(e) => setWidgetName(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold">Display Mode</Label>
              <div className="flex space-x-2">
                {(['card', 'table', 'chart'] as const).map((mode) => (
                  <Button
                    key={mode}
                    variant={displayMode === mode ? "default" : "outline"}
                    size="sm"
                    onClick={() => setDisplayMode(mode)}
                    className="capitalize flex-1"
                  >
                    {mode}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* API URL */}
          <div className="space-y-2 mt-4">
            <Label htmlFor="edit-api-url" className="text-sm font-semibold">API URL</Label>
            <div className="flex space-x-2">
              <Input
                id="edit-api-url"
                placeholder="https://api.example.com/data"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="flex-1 h-11"
              />
              <Button 
                onClick={handleTestApi} 
                disabled={!apiUrl || isTestingApi}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 px-6"
              >
                {isTestingApi ? 'Testing...' : 'Test API'}
              </Button>
            </div>
            
            {/* API Test Result */}
            {apiTestResult && (
              <Card className={`p-4 ${
                apiTestResult.success 
                  ? 'bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800' 
                  : 'bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800'
              }`}>
                <div className="flex items-start space-x-3">
                  {apiTestResult.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  )}
                  <div>
                    <p className={`font-medium ${
                      apiTestResult.success ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                    }`}>
                      {apiTestResult.success ? 'API Connection Successful!' : 'Connection Failed'}
                    </p>
                    <p className={`text-sm ${
                      apiTestResult.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
                    }`}>
                      {apiTestResult.message}
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Refresh Interval */}
          <div className="space-y-2 mt-4">
            <Label htmlFor="edit-refresh-interval" className="text-sm font-semibold">Refresh Interval (seconds)</Label>
            <Input
              id="edit-refresh-interval"
              type="number"
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              min="10"
              max="3600"
              className="w-32 h-11"
            />
          </div>

          {/* Field Selection */}
          {apiTestResult?.success && (
            <div className="space-y-3 mt-6">
              <Label htmlFor="edit-field-search" className="text-sm font-semibold">Search Fields</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="edit-field-search"
                  placeholder="Search for fields..."
                  value={fieldSearch}
                  onChange={(e) => setFieldSearch(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="edit-arrays-only"
                  checked={showArraysOnly}
                  onChange={(e) => setShowArraysOnly(e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="edit-arrays-only" className="text-sm">
                  Show arrays only (recommended for table widgets)
                </Label>
              </div>

              {/* Available Fields */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">
                  Available Fields ({filteredFields.length})
                </Label>
                <Card className="max-h-64 overflow-y-auto border">
                  {filteredFields.length === 0 ? (
                    <div className="text-center py-8 px-4">
                      <div className="text-muted-foreground">
                        {apiTestResult?.fields.length === 0 
                          ? 'No fields found in API response' 
                          : 'No fields match your search criteria'
                        }
                      </div>
                    </div>
                  ) : (
                    <div className="divide-y">
                      {filteredFields.map((field, idx) => (
                        <div
                          key={getUniqueKey(field, idx)}
                          className="flex items-center justify-between p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                          onClick={() => toggleFieldSelection(field.path)}
                        >
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400">
                              {field.path}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              <span className="inline-block px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs mr-2">
                                {field.type}
                              </span>
                              {String(field.value).substring(0, 60)}
                              {String(field.value).length > 60 && '...'}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 ml-2"
                          >
                            {selectedFields.includes(field.path) ? (
                              <X className="h-4 w-4" />
                            ) : (
                              <span className="h-4 w-4">+</span>
                            )}
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>

              {/* Selected Fields */}
              {selectedFields.length > 0 && (
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">
                    Selected Fields ({selectedFields.length})
                  </Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {selectedFields.map((fieldPath, idx) => (
                      <Card key={`${fieldPath}__${idx}`} className="p-3 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="font-mono text-sm font-medium text-blue-700 dark:text-blue-300">
                              {fieldPath}
                            </div>
                            <div className="text-xs text-blue-600 dark:text-blue-400">
                              {fieldPath.split('.').pop()}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeSelectedField(fieldPath);
                            }}
                            className="h-6 w-6 p-0 text-red-500 hover:text-red-700 ml-2"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t">
          <Button variant="outline" onClick={handleClose} className="px-6">
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={
              !widgetName || 
              !apiUrl || 
              selectedFields.length === 0
            }
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6"
          >
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
