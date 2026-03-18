import { Button, Form, Input, message } from 'antd';

interface FormValues {
  username: string;
  email: string;
  password: string;
}

function User() {
  const [form] = Form.useForm();

  // 提交表单时的回调函数
  const onFinish = (values: FormValues) => {
    console.log('表单提交成功：', values);
    message.success('提交成功！');
  };

  // 表单验证失败时的回调函数
  const onFinishFailed = (errorInfo: any) => {
    console.log('表单验证失败：', errorInfo);
    message.error('请检查表单填写是否正确');
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <h2>用户注册表单</h2>
      <Form
        form={form}
        name="user-form"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        layout="vertical"
      >
        {/* 用户名输入框 */}
        <Form.Item
          label="用户名"
          name="username"
          rules={[
            { required: true, message: '请输入用户名' },
            { min: 3, message: '用户名至少3个字符' },
          ]}
        >
          <Input placeholder="请输入用户名" />
        </Form.Item>

        {/* 邮箱输入框 */}
        <Form.Item
          label="邮箱"
          name="email"
          rules={[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '请输入有效的邮箱地址' },
          ]}
        >
          <Input placeholder="请输入邮箱" />
        </Form.Item>

        {/* 密码输入框 */}
        <Form.Item
          label="密码"
          name="password"
          rules={[
            { required: true, message: '请输入密码' },
            { min: 6, message: '密码至少6个字符' },
          ]}
        >
          <Input.Password placeholder="请输入密码" />
        </Form.Item>

        {/* 提交按钮 */}
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            提交
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default User;
