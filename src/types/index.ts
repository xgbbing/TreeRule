// 运算符类型
export enum OperatorType {
  GREATER_THAN = 1, // 大于
  LESS_THAN = 2, // 小于
  GREATER_THAN_OR_EQUAL = 3, // 大于等于
  LESS_THAN_OR_EQUAL = 4, // 小于等于
  CONTAINS = 11, // 包含
  NOT_CONTAINS = 13, // 不包含
}

export const OperatorLabels: Record<OperatorType, string> = {
  [OperatorType.GREATER_THAN]: '大于',
  [OperatorType.LESS_THAN]: '小于',
  [OperatorType.GREATER_THAN_OR_EQUAL]: '大于等于',
  [OperatorType.LESS_THAN_OR_EQUAL]: '小于等于',
  [OperatorType.CONTAINS]: '包含',
  [OperatorType.NOT_CONTAINS]: '不包含',
}

// 值类型
export enum ValueType {
  TEXT = 'TEXT',
  NUMBER = 'NUMBER',
  FILE = 'FILE',
  SINGLE_SELECT = 'SINGLE_SELECT',
  MULTIPLE_SELECT = 'MULTIPLE_SELECT',
}

export const ValueTypeLabels: Record<ValueType, string> = {
  [ValueType.TEXT]: '文本',
  [ValueType.NUMBER]: '数字',
  [ValueType.FILE]: '文件',
  [ValueType.SINGLE_SELECT]: '单选框',
  [ValueType.MULTIPLE_SELECT]: '多选框',
}

// 关系类型
export enum RelationType {
  AND = 1, // 且
  OR = 2, // 或
}

export const RelationTypeLabels: Record<RelationType, string> = {
  [RelationType.AND]: '且',
  [RelationType.OR]: '或',
}

// 指标选项（从接口获取）
export interface IndicatorOption {
  label: string
  value: string
}

// 指标定义（从接口获取）
export interface IndicatorDefinition {
  name: string
  code: string
  type: ValueType
  options?: IndicatorOption[] // 用于单选/多选的选项
}

// 指标DTO
export interface IndicatorDto {
  name: string
  code: string
  compareName: string
  mode: OperatorType
  options: string[]
  calculateType: string
  type: ValueType
  startDate: string | null
  endDate: string | null
  disableName: boolean
  disableMode: boolean
  disableOption: boolean
  disableCopy: boolean
  disableDelete: boolean
  extCode: string | null
  indicatorType: string | null
}

// 规则节点
export interface SelectorRule {
  relationType: RelationType
  completedNum: number | null
  indicatorDtos: IndicatorDto[]
  subSelectorRules: SelectorRule[]
  disableRelationType: boolean
  relationTypeValue: string
  indicatorCount: number
}