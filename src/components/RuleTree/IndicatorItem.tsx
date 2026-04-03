import React from 'react'
import { Select, Input, InputNumber, Upload, Button, Space, Tag } from 'antd'
import { UploadOutlined, DeleteOutlined, CopyOutlined } from '@ant-design/icons'
import type { IndicatorDto, IndicatorDefinition, OperatorType, ValueType } from '../../types'
import { OperatorType as OpType, OperatorLabels, ValueType as VType } from '../../types'

const { Option } = Select

interface IndicatorItemProps {
  indicator: IndicatorDto
  indicatorDefinitions: IndicatorDefinition[]
  onChange: (indicator: IndicatorDto) => void
  onDelete: () => void
  onCopy?: () => void
}

const IndicatorItem: React.FC<IndicatorItemProps> = ({
  indicator,
  indicatorDefinitions,
  onChange,
  onDelete,
  onCopy,
}) => {
  // 根据值类型获取可用的运算符
  const getAvailableOperators = (type: ValueType): OperatorType[] => {
    switch (type) {
      case VType.NUMBER:
        return [
          OpType.GREATER_THAN,
          OpType.LESS_THAN,
          OpType.GREATER_THAN_OR_EQUAL,
          OpType.LESS_THAN_OR_EQUAL,
          OpType.CONTAINS,
          OpType.NOT_CONTAINS,
        ]
      case VType.TEXT:
        return [OpType.CONTAINS, OpType.NOT_CONTAINS]
      case VType.SINGLE_SELECT:
      case VType.MULTIPLE_SELECT:
        return [OpType.CONTAINS, OpType.NOT_CONTAINS]
      case VType.FILE:
        return [OpType.CONTAINS, OpType.NOT_CONTAINS]
      default:
        return [OpType.CONTAINS, OpType.NOT_CONTAINS]
    }
  }

  // 处理指标名称变化
  const handleNameChange = (code: string) => {
    const definition = indicatorDefinitions.find((d) => d.code === code)
    if (definition) {
      onChange({
        ...indicator,
        name: definition.name,
        code: definition.code,
        type: definition.type,
        mode: 0 as any,
        compareName: '',
        options: [],
      })
    }
  }

  // 处理运算符变化
  const handleOperatorChange = (mode: OperatorType) => {
    onChange({
      ...indicator,
      mode,
      compareName: OperatorLabels[mode],
    })
  }

  // 处理值变化
  const handleValueChange = (value: any) => {
    let options: string[] = []
    if (Array.isArray(value)) {
      options = value
    } else if (value !== null && value !== undefined) {
      options = [String(value)]
    }
    onChange({
      ...indicator,
      options,
    })
  }

  // 渲染值输入组件
  const renderValueInput = () => {
    const definition = indicatorDefinitions.find((d) => d.code === indicator.code)
    if (!definition) {
      return <Input placeholder="请先选择指标" disabled style={{ width: 200 }} />
    }

    switch (definition.type) {
      case VType.TEXT:
        return (
          <Input
            placeholder="请输入文本"
            value={indicator.options[0] || ''}
            onChange={(e) => handleValueChange(e.target.value)}
            style={{ width: 200 }}
          />
        )

      case VType.NUMBER:
        return (
          <InputNumber
            placeholder="请输入数字"
            value={indicator.options[0] ? Number(indicator.options[0]) : undefined}
            onChange={(value) => handleValueChange(value)}
            style={{ width: 200 }}
          />
        )

      case VType.SINGLE_SELECT:
        return (
          <Select
            placeholder="请选择"
            value={indicator.options[0] || undefined}
            onChange={handleValueChange}
            style={{ width: 200 }}
            allowClear
          >
            {definition.options?.map((opt) => (
              <Option key={opt.value} value={opt.value}>
                {opt.label}
              </Option>
            ))}
          </Select>
        )

      case VType.MULTIPLE_SELECT:
        return (
          <Select
            mode="multiple"
            placeholder="请选择（可多选）"
            value={indicator.options}
            onChange={handleValueChange}
            style={{ width: 200 }}
            allowClear
          >
            {definition.options?.map((opt) => (
              <Option key={opt.value} value={opt.value}>
                {opt.label}
              </Option>
            ))}
          </Select>
        )

      case VType.FILE:
        return (
          <Upload
            beforeUpload={(file) => {
              handleValueChange(file.name)
              return false
            }}
            showUploadList={false}
          >
            <Button icon={<UploadOutlined />} style={{ width: 200 }}>
              {indicator.options[0] || '上传文件'}
            </Button>
          </Upload>
        )

      default:
        return <Input placeholder="请输入值" style={{ width: 200 }} />
    }
  }

  const availableOperators = getAvailableOperators(indicator.type)

  return (
    <div className="indicator-item">
      <Space size="small" wrap>
        <Tag color="blue">{indicator.name || '未选择指标'}</Tag>
        <Select
          placeholder="选择指标"
          value={indicator.code || undefined}
          onChange={handleNameChange}
          style={{ width: 180 }}
          showSearch
          optionFilterProp="children"
          disabled={indicator.disableName}
        >
          {indicatorDefinitions.map((def) => (
            <Option key={def.code} value={def.code}>
              {def.name}
            </Option>
          ))}
        </Select>

        <Select
          placeholder="运算符"
          value={indicator.mode || undefined}
          onChange={handleOperatorChange}
          style={{ width: 120 }}
          disabled={indicator.disableMode || !indicator.code}
        >
          {availableOperators.map((op) => (
            <Option key={op} value={op}>
              {OperatorLabels[op]}
            </Option>
          ))}
        </Select>

        {renderValueInput()}

        <Button
          type="text"
          icon={<CopyOutlined />}
          onClick={onCopy}
          title="复制"
          disabled={indicator.disableCopy}
        />
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={onDelete}
          title="删除"
          disabled={indicator.disableDelete}
        />
      </Space>
    </div>
  )
}

export default IndicatorItem