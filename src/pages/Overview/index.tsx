import { Table } from 'antd';
import type { TableColumnsType } from 'antd';

// 定义数据类型
interface User {
  key: string;
  name: string;
  age: number;
  address: string;
}

// 定义表格列配置
const columns: TableColumnsType<User> = [
  {
    title: '姓名',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '年龄',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: '地址',
    dataIndex: 'address',
    key: 'address',
  },
];

// 表格数据
const data: User[] = [
  {
    key: '1',
    name: '张三',
    age: 25,
    address: '北京市朝阳区',
  },
  {
    key: '2',
    name: '李四',
    age: 30,
    address: '上海市浦东新区',
  },
  {
    key: '3',
    name: '王五',
    age: 28,
    address: '广州市天河区',
  },
];

function Overview() {
  return (
    <div>
      <h2>用户信息表格</h2>
      <Table columns={columns} dataSource={data} />
    </div>
  );
}

export default Overview;
