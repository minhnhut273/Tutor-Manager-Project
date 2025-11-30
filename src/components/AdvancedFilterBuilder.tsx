import React from 'react';
import { X, Plus, Save } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Label } from './ui/label';

export interface FilterCondition {
  id: string;
  field: string;
  operator: string;
  value: string | number;
}

export interface FilterGroup {
  id: string;
  logic: 'AND' | 'OR';
  conditions: FilterCondition[];
}

interface AdvancedFilterBuilderProps {
  onApplyFilter: (group: FilterGroup) => void;
  onClearFilter: () => void;
  savedFilters?: { name: string; group: FilterGroup }[];
}

const FIELD_OPTIONS = [
  { value: 'gpa', label: 'GPA', type: 'number' },
  { value: 'drl', label: 'ĐRL', type: 'number' },
  { value: 'faculty', label: 'Khoa', type: 'select' },
  { value: 'program', label: 'Chương trình', type: 'select' },
  { value: 'scholarshipStatus', label: 'Trạng thái HB', type: 'select' },
  { value: 'credits', label: 'Tín chỉ', type: 'number' },
];

const NUMBER_OPERATORS = [
  { value: '>', label: '>' },
  { value: '>=', label: '≥' },
  { value: '=', label: '=' },
  { value: '<', label: '<' },
  { value: '<=', label: '≤' },
];

const SELECT_OPERATORS = [
  { value: '=', label: '=' },
  { value: '!=', label: '≠' },
];

const FACULTY_OPTIONS = [
  'Khoa KHMT',
  'Khoa Điện-Điện tử',
  'Khoa Cơ khí',
  'Khoa Hóa',
  'Khoa Xây dựng',
  'Khoa Môi trường',
  'Khoa Y sinh',
  'Khoa Quản lý CN',
];

const PROGRAM_OPTIONS = [
  'Chính quy',
  'Chất lượng cao',
  'Liên kết quốc tế',
];

const SCHOLARSHIP_STATUS_OPTIONS = [
  { value: 'Eligible', label: 'Đủ điều kiện' },
  { value: 'Pending', label: 'Chờ duyệt' },
  { value: 'Approved', label: 'Đã duyệt' },
  { value: 'Rejected', label: 'Từ chối' },
  { value: 'None', label: 'Chưa xét' },
];

export function AdvancedFilterBuilder({ 
  onApplyFilter, 
  onClearFilter,
  savedFilters = []
}: AdvancedFilterBuilderProps) {
  const [filterGroup, setFilterGroup] = React.useState<FilterGroup>({
    id: 'group-1',
    logic: 'AND',
    conditions: []
  });
  
  const [showBuilder, setShowBuilder] = React.useState(false);
  
  const addCondition = () => {
    const newCondition: FilterCondition = {
      id: `condition-${Date.now()}`,
      field: 'gpa',
      operator: '>',
      value: ''
    };
    
    setFilterGroup(prev => ({
      ...prev,
      conditions: [...prev.conditions, newCondition]
    }));
  };
  
  const removeCondition = (conditionId: string) => {
    setFilterGroup(prev => ({
      ...prev,
      conditions: prev.conditions.filter(c => c.id !== conditionId)
    }));
  };
  
  const updateCondition = (
    conditionId: string, 
    field: keyof FilterCondition, 
    value: any
  ) => {
    setFilterGroup(prev => ({
      ...prev,
      conditions: prev.conditions.map(c =>
        c.id === conditionId ? { ...c, [field]: value } : c
      )
    }));
  };
  
  const handleApply = () => {
    // Validate that all conditions have values
    const isValid = filterGroup.conditions.every(c => c.value !== '' && c.value !== null);
    
    if (!isValid) {
      alert('Vui lòng điền đầy đủ giá trị cho tất cả điều kiện');
      return;
    }
    
    onApplyFilter(filterGroup);
    setShowBuilder(false);
  };
  
  const handleClear = () => {
    setFilterGroup({
      id: 'group-1',
      logic: 'AND',
      conditions: []
    });
    onClearFilter();
    setShowBuilder(false);
  };
  
  const loadSavedFilter = (filter: { name: string; group: FilterGroup }) => {
    setFilterGroup(filter.group);
    onApplyFilter(filter.group);
    setShowBuilder(false);
  };
  
  const getFieldType = (fieldValue: string) => {
    return FIELD_OPTIONS.find(f => f.value === fieldValue)?.type || 'number';
  };
  
  const getOperatorOptions = (fieldValue: string) => {
    const type = getFieldType(fieldValue);
    return type === 'number' ? NUMBER_OPERATORS : SELECT_OPERATORS;
  };
  
  const getValueOptions = (fieldValue: string) => {
    switch (fieldValue) {
      case 'faculty':
        return FACULTY_OPTIONS;
      case 'program':
        return PROGRAM_OPTIONS;
      case 'scholarshipStatus':
        return SCHOLARSHIP_STATUS_OPTIONS;
      default:
        return [];
    }
  };
  
  const getConditionLabel = (condition: FilterCondition) => {
    const field = FIELD_OPTIONS.find(f => f.value === condition.field);
    const operator = condition.operator;
    let value = condition.value;
    
    // Format value based on field type
    if (condition.field === 'scholarshipStatus') {
      const status = SCHOLARSHIP_STATUS_OPTIONS.find(s => s.value === value);
      value = status?.label || value;
    }
    
    return `${field?.label} ${operator} ${value}`;
  };
  
  return (
    <div className="space-y-3">
      {/* Quick Filters / Saved Filters */}
      {savedFilters.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-neutral-500 dark:text-neutral-400">Bộ lọc nhanh:</span>
          {savedFilters.map((filter, idx) => (
            <Button
              key={idx}
              variant="outline"
              size="sm"
              onClick={() => loadSavedFilter(filter)}
              className="gap-1"
            >
              {filter.name}
            </Button>
          ))}
        </div>
      )}
      
      {/* Active Filter Chips */}
      {filterGroup.conditions.length > 0 && !showBuilder && (
        <div className="flex items-center gap-2 flex-wrap p-3 bg-[#e3f2fd] dark:bg-[#0d47a1]/20 rounded-lg">
          <span className="text-neutral-700 dark:text-neutral-300">
            Bộ lọc hiện tại:
          </span>
          {filterGroup.conditions.map((condition, idx) => (
            <React.Fragment key={condition.id}>
              {idx > 0 && (
                <span className="text-neutral-500 dark:text-neutral-400 px-1">
                  {filterGroup.logic}
                </span>
              )}
              <Badge 
                variant="secondary"
                className="gap-2 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50"
              >
                {getConditionLabel(condition)}
                <button
                  onClick={() => removeCondition(condition.id)}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            </React.Fragment>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowBuilder(true)}
            className="ml-2"
          >
            Chỉnh sửa
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            Xóa bộ lọc
          </Button>
        </div>
      )}
      
      {/* Filter Builder */}
      {(showBuilder || filterGroup.conditions.length === 0) && (
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-neutral-900 dark:text-neutral-50">Bộ lọc nâng cao</h4>
            <div className="flex items-center gap-2">
              <Label className="text-neutral-500 dark:text-neutral-400">Kết hợp:</Label>
              <Select
                value={filterGroup.logic}
                onValueChange={(value) => 
                  setFilterGroup(prev => ({ ...prev, logic: value as 'AND' | 'OR' }))
                }
              >
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AND">AND</SelectItem>
                  <SelectItem value="OR">OR</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Conditions */}
          <div className="space-y-3">
            {filterGroup.conditions.map((condition, idx) => (
              <div key={condition.id} className="flex items-center gap-2">
                {idx > 0 && (
                  <span className="text-neutral-500 dark:text-neutral-400 w-12 text-center">
                    {filterGroup.logic}
                  </span>
                )}
                {idx === 0 && <div className="w-12" />}
                
                {/* Field Select */}
                <Select
                  value={condition.field}
                  onValueChange={(value) => {
                    updateCondition(condition.id, 'field', value);
                    // Reset operator and value when field changes
                    const type = getFieldType(value);
                    const defaultOp = type === 'number' ? '>' : '=';
                    updateCondition(condition.id, 'operator', defaultOp);
                    updateCondition(condition.id, 'value', '');
                  }}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FIELD_OPTIONS.map(field => (
                      <SelectItem key={field.value} value={field.value}>
                        {field.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {/* Operator Select */}
                <Select
                  value={condition.operator}
                  onValueChange={(value) => updateCondition(condition.id, 'operator', value)}
                >
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {getOperatorOptions(condition.field).map(op => (
                      <SelectItem key={op.value} value={op.value}>
                        {op.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {/* Value Input */}
                {getFieldType(condition.field) === 'number' ? (
                  <Input
                    type="number"
                    step="0.1"
                    value={condition.value}
                    onChange={(e) => updateCondition(condition.id, 'value', parseFloat(e.target.value) || '')}
                    placeholder="Giá trị"
                    className="w-32"
                  />
                ) : (
                  <Select
                    value={condition.value as string}
                    onValueChange={(value) => updateCondition(condition.id, 'value', value)}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Chọn giá trị" />
                    </SelectTrigger>
                    <SelectContent>
                      {getValueOptions(condition.field).map(option => (
                        <SelectItem 
                          key={typeof option === 'string' ? option : option.value} 
                          value={typeof option === 'string' ? option : option.value}
                        >
                          {typeof option === 'string' ? option : option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                
                {/* Remove Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeCondition(condition.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
          
          {/* Add Condition Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={addCondition}
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Thêm điều kiện
          </Button>
          
          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-neutral-200 dark:border-neutral-700">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setShowBuilder(false);
                if (filterGroup.conditions.length === 0) {
                  onClearFilter();
                }
              }}
            >
              Hủy
            </Button>
            <div className="flex gap-2">
              {filterGroup.conditions.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClear}
                >
                  Xóa tất cả
                </Button>
              )}
              <Button
                size="sm"
                onClick={handleApply}
                disabled={filterGroup.conditions.length === 0}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                Áp dụng bộ lọc
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
