import React, { useState, useEffect } from 'react'
import { Button, Space, message, Spin } from 'antd'
import { SaveOutlined, ReloadOutlined } from '@ant-design/icons'
import type { SelectorRule, IndicatorDefinition } from '../../types'
import { createEmptyRule } from '../../types'
import { fetchIndicatorDefinitions, saveRule } from '../../mock/data'
import RuleNode from './RuleNode'
import './RuleTree.css'

const RuleTree: React.FC = () => {
  const [rule, setRule] = useState<SelectorRule>(createEmptyRule())
  const [indicatorDefinitions, setIndicatorDefinitions] = useState<IndicatorDefinition[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  // 加载指标定义
  useEffect(() => {
    loadIndicatorDefinitions()
  }, [])

  const loadIndicatorDefinitions = async () => {
    setLoading(true)
    try {
      const definitions = await fetchIndicatorDefinitions()
      setIndicatorDefinitions(definitions)
      message.success('指标列表加载成功')
    } catch (error) {
      message.error('指标列表加载失败')
      console.error('Failed to load indicator definitions:', error)
    } finally {
      setLoading(false)
    }
  }

  // 保存规则
  const handleSave = async () => {
    // 验证规则
    if (rule.indicatorDtos.length === 0 && rule.subSelectorRules.length === 0) {
      message.warning('请至少添加一个指标或子规则')
      return
    }

    // 检查指标是否完整
    const hasIncompleteIndicator = rule.indicatorDtos.some((indicator) => {
      return !indicator.code || !indicator.mode || indicator.options.length === 0
    })
    if (hasIncompleteIndicator) {
      message.warning('请完善所有指标的配置')
      return
    }

    setSaving(true)
    try {
      const result = await saveRule(rule)
      if (result.success) {
        message.success('规则保存成功')
        console.log('Saved rule:', result.data)
      }
    } catch (error) {
      message.error('规则保存失败')
      console.error('Failed to save rule:', error)
    } finally {
      setSaving(false)
    }
  }

  // 重置规则
  const handleReset = () => {
    setRule(createEmptyRule())
    message.info('规则已重置')
  }

  // 导出 JSON
  const handleExport = () => {
    const json = JSON.stringify(rule, null, 2)
    console.log('Exported rule:', json)

    // 复制到剪贴板
    navigator.clipboard.writeText(json).then(() => {
      message.success('规则已复制到剪贴板')
    }).catch(() => {
      message.error('复制失败，请查看控制台')
    })
  }

  if (loading) {
    return (
      <div className="rule-tree-loading">
        <Spin size="large" tip="加载中..." />
      </div>
    )
  }

  return (
    <div className="rule-tree-container">
      <div className="rule-tree-header">
        <h2>树形规则选择器</h2>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={loadIndicatorDefinitions}>
            刷新指标
          </Button>
          <Button type="default" onClick={handleReset}>
            重置
          </Button>
          <Button type="primary" icon={<SaveOutlined />} loading={saving} onClick={handleSave}>
            保存规则
          </Button>
          <Button onClick={handleExport}>
            导出 JSON
          </Button>
        </Space>
      </div>

      <div className="rule-tree-content">
        <RuleNode
          rule={rule}
          indicatorDefinitions={indicatorDefinitions}
          onChange={setRule}
          level={0}
        />
      </div>

      <div className="rule-tree-preview">
        <h4>数据预览：</h4>
        <pre>{JSON.stringify(rule, null, 2)}</pre>
      </div>
    </div>
  )
}

export default RuleTree