import { Button, Flex, Form, Input, Typography } from "antd";
import { ApiService } from "api/api.service";
import PageTitle from "components/PageTitle";
import EntryLayout from "layout/EntryLayout";
import { Link, useNavigate } from "react-router-dom";

// import styles from "./Login.module.scss";

type T_FormValues = { email: string; password: string };

function Login() {
  const navigate = useNavigate();
  const login = ApiService.user.useLogin();

  function handleLogin(values: T_FormValues) {
    login.mutate(values, {
      onSuccess: () => {
        navigate("/dashboard");
      },
    });
  }

  return (
    <EntryLayout>
      <PageTitle title="Login" pageTitle={[{ title: "Login" }]} />
      <Typography.Title level={3}>Login</Typography.Title>
      <Form layout="vertical" onFinish={handleLogin}>
        <Form.Item name={"email"} label="Email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>
        <Form.Item name={"password"} label="Password" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item>
          <Button block loading={login.isPending} type="primary" htmlType="submit">
            Login
          </Button>
        </Form.Item>
      </Form>
      <Flex gap={4} justify="center">
        <Typography.Text>Don&apos;t have an account?</Typography.Text>
        <Link to={`/register`}>Register</Link>
      </Flex>
    </EntryLayout>
  );
}

export default Login;
