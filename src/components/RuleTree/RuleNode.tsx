import React from 'react'
import { Select, Button, Space, Card, Divider } from 'antd'
import { PlusOutlined, BranchesOutlined, DeleteOutlined } from '@ant-design/icons'
import type { SelectorRule, IndicatorDto, IndicatorDefinition } from '../../types'
import { RelationType, RelationTypeLabels } from '../../types'
import { createEmptyRule } from '../../mock/data'
import IndicatorItem from './IndicatorItem'

const { Option } = Select

interface RuleNodeProps {
  rule: SelectorRule
  indicatorDefinitions: IndicatorDefinition[]
  onChange: (rule: SelectorRule) => void
  onDelete?: () => void
  level?: number
}

const RuleNode: React.FC<RuleNodeProps> = ({
  rule,
  indicatorDefinitions,
  onChange,
  onDelete,
  level = 0,
}) => {
  // 处理关系类型变化
  const handleRelationTypeChange = (type: RelationType) => {
    onChange({
      ...rule,
      relationType: type,
      relationTypeValue: RelationTypeLabels[type],
    })
  }

  // 添加指标
  const handleAddIndicator = () => {
    const newIndicator: IndicatorDto = {
      name: '',
      code: '',
      compareName: '',
      mode: 0 as any,
      options: [],
      calculateType: '',
      type: '' as any,
      startDate: null,
      endDate: null,
      disableName: false,
      disableMode: false,
      disableOption: false,
      disableCopy: false,
      disableDelete: false,
      extCode: null,
      indicatorType: null,
    }
    onChange({
      ...rule,
      indicatorDtos: [...rule.indicatorDtos, newIndicator],
      indicatorCount: rule.indicatorDtos.length + 1,
    })
  }

  // 更新指标
  const handleIndicatorChange = (index: number, indicator: IndicatorDto) => {
    const newIndicators = [...rule.indicatorDtos]
    newIndicators[index] = indicator
    onChange({
      ...rule,
      indicatorDtos: newIndicators,
    })
  }

  // 删除指标
  const handleIndicatorDelete = (index: number) => {
    const newIndicators = rule.indicatorDtos.filter((_, i) => i !== index)
    onChange({
      ...rule,
      indicatorDtos: newIndicators,
      indicatorCount: newIndicators.length,
    })
  }

  // 复制指标
  const handleIndicatorCopy = (index: number) => {
    const indicatorToCopy = rule.indicatorDtos[index]
    const newIndicator: IndicatorDto = {
      ...indicatorToCopy,
      options: [...indicatorToCopy.options],
    }
    const newIndicators = [...rule.indicatorDtos]
    newIndicators.splice(index + 1, 0, newIndicator)
    onChange({
      ...rule,
      indicatorDtos: newIndicators,
      indicatorCount: newIndicators.length,
    })
  }

  // 添加子规则
  const handleAddSubRule = () => {
    const newSubRule = createEmptyRule()
    onChange({
      ...rule,
      subSelectorRules: [...rule.subSelectorRules, newSubRule],
    })
  }

  // 更新子规则
  const handleSubRuleChange = (index: number, subRule: SelectorRule) => {
    const newSubRules = [...rule.subSelectorRules]
    newSubRules[index] = subRule
    onChange({
      ...rule,
      subSelectorRules: newSubRules,
    })
  }

  // 删除子规则
  const handleSubRuleDelete = (index: number) => {
    const newSubRules = rule.subSelectorRules.filter((_, i) => i !== index)
    onChange({
      ...rule,
      subSelectorRules: newSubRules,
    })
  }

  const isRoot = level === 0
  const cardStyle = {
    marginBottom: 12,
    borderColor: isRoot ? '#1890ff' : '#d9d9d9',
    backgroundColor: isRoot ? '#fafafa' : '#fff',
  }

  return (
    <Card
      size="small"
      style={cardStyle}
      title={
        <Space>
          <Select
            value={rule.relationType}
            onChange={handleRelationTypeChange}
            style={{ width: 80 }}
            disabled={rule.disableRelationType}
          >
            <Option value={RelationType.AND}>{RelationTypeLabels[RelationType.AND]}</Option>
            <Option value={RelationType.OR}>{RelationTypeLabels[RelationType.OR]}</Option>
          </Select>
          <span className="rule-label">
            {rule.indicatorDtos.length > 0 && `(${rule.indicatorDtos.length} 个指标)`}
            {rule.subSelectorRules.length > 0 && ` (${rule.subSelectorRules.length} 个子规则)`}
          </span>
        </Space>
      }
      extra={
        !isRoot && onDelete ? (
          <Button type="text" danger icon={<DeleteOutlined />} onClick={onDelete} title="删除规则组" />
        ) : null
      }
    >
      {/* 指标列表 */}
      {rule.indicatorDtos.length > 0 && (
        <div className="indicator-list">
          {rule.indicatorDtos.map((indicator, index) => (
            <div key={index} className="indicator-wrapper">
              {index > 0 && (
                <div className="relation-label">
                  <Divider type="vertical" />
                  <span>{rule.relationTypeValue}</span>
                  <Divider type="vertical" />
                </div>
              )}
              <IndicatorItem
                indicator={indicator}
                indicatorDefinitions={indicatorDefinitions}
                onChange={(updated) => handleIndicatorChange(index, updated)}
                onDelete={() => handleIndicatorDelete(index)}
                onCopy={() => handleIndicatorCopy(index)}
              />
            </div>
          ))}
        </div>
      )}

      {/* 子规则列表 */}
      {rule.subSelectorRules.length > 0 && (
        <div className="sub-rules-container" style={{ marginTop: 12 }}>
          {rule.subSelectorRules.map((subRule, index) => (
            <div key={index} className="sub-rule-wrapper">
              {index > 0 && (
                <div className="relation-label" style={{ textAlign: 'center', margin: '8px 0' }}>
                  <span style={{ color: '#1890ff' }}>{rule.relationTypeValue}</span>
                </div>
              )}
              <RuleNode
                rule={subRule}
                indicatorDefinitions={indicatorDefinitions}
                onChange={(updated) => handleSubRuleChange(index, updated)}
                onDelete={() => handleSubRuleDelete(index)}
                level={level + 1}
              />
            </div>
          ))}
        </div>
      )}

      {/* 操作按钮 */}
      <Divider style={{ margin: '12px 0' }} />
      <Space>
        <Button type="dashed" icon={<PlusOutlined />} onClick={handleAddIndicator}>
          添加指标
        </Button>
        <Button type="dashed" icon={<BranchesOutlined />} onClick={handleAddSubRule}>
          添加子规则
        </Button>
      </Space>
    </Card>
  )
}

export default RuleNode