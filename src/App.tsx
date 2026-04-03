import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import 'antd/dist/reset.css'
import './App.css'
import { RuleTree } from './components/RuleTree'

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <RuleTree />
    </ConfigProvider>
  )
}

export default App