import { IndicatorDefinition, ValueType, SelectorRule } from '../types'

// Mock 指标定义列表（模拟从接口获取）
export const mockIndicatorDefinitions: IndicatorDefinition[] = [
  {
    name: '是否有效',
    code: '10098',
    type: ValueType.MULTIPLE_SELECT,
    options: [
      { label: '是', value: '1' },
      { label: '否', value: '0' },
    ],
  },
  {
    name: '配送类型',
    code: '100076',
    type: ValueType.MULTIPLE_SELECT,
    options: [
      { label: '自配送', value: '自配送' },
      { label: '选推', value: '选推' },
      { label: '平台配送', value: '平台配送' },
    ],
  },
  {
    name: '业务标识',
    code: '100043',
    type: ValueType.MULTIPLE_SELECT,
    options: [
      { label: 'BL', value: 'BL' },
      { label: 'BD', value: 'BD' },
      { label: 'XC', value: 'XC' },
    ],
  },
  {
    name: '订单金额',
    code: '10001',
    type: ValueType.NUMBER,
  },
  {
    name: '商品数量',
    code: '10002',
    type: ValueType.NUMBER,
  },
  {
    name: '客户名称',
    code: '10003',
    type: ValueType.TEXT,
  },
  {
    name: '订单状态',
    code: '10004',
    type: ValueType.SINGLE_SELECT,
    options: [
      { label: '待支付', value: 'pending' },
      { label: '已支付', value: 'paid' },
      { label: '已发货', value: 'shipped' },
      { label: '已完成', value: 'completed' },
      { label: '已取消', value: 'cancelled' },
    ],
  },
  {
    name: '附件材料',
    code: '10005',
    type: ValueType.FILE,
  },
  {
    name: '商品分类',
    code: '10006',
    type: ValueType.MULTIPLE_SELECT,
    options: [
      { label: '电子产品', value: 'electronics' },
      { label: '服装', value: 'clothing' },
      { label: '食品', value: 'food' },
      { label: '图书', value: 'books' },
    ],
  },
  {
    name: '用户等级',
    code: '10007',
    type: ValueType.SINGLE_SELECT,
    options: [
      { label: '普通会员', value: 'normal' },
      { label: '银卡会员', value: 'silver' },
      { label: '金卡会员', value: 'gold' },
      { label: '钻石会员', value: 'diamond' },
    ],
  },
]

// Mock API: 获取指标定义列表
export const fetchIndicatorDefinitions = (): Promise<IndicatorDefinition[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockIndicatorDefinitions)
    }, 300)
  })
}

// Mock API: 保存规则
export const saveRule = (rule: SelectorRule): Promise<{ success: boolean; data: SelectorRule }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: rule })
    }, 500)
  })
}

// 创建空的指标DTO
export const createEmptyIndicatorDto = (
  definition: IndicatorDefinition
): import('../types').IndicatorDto => {
  return {
    name: definition.name,
    code: definition.code,
    compareName: '',
    mode: 0 as any,
    options: [],
    calculateType: '',
    type: definition.type,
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
}

// 创建空的规则节点
export const createEmptyRule = (): SelectorRule => {
  return {
    relationType: 1,
    completedNum: null,
    indicatorDtos: [],
    subSelectorRules: [],
    disableRelationType: false,
    relationTypeValue: '且',
    indicatorCount: 0,
  }
}