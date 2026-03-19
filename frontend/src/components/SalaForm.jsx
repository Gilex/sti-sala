import { Form, Input, Checkbox, Button, Card } from "antd";

export default function SalaForm({ initialValues, onSubmit }) {
  const [form] = Form.useForm();

  return (
    <Card title="Registo de Sala">
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={onSubmit}
      >
        {/* Dados básicos */}
        <Form.Item name="edificio" label="Edifício" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="piso" label="Piso" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="nome" label="Nome" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="numero" label="Número">
          <Input />
        </Form.Item>

        {/* PROJETOR */}
        <Card type="inner" title="Projetor">
          <Form.Item name="projetor" valuePropName="checked">
            <Checkbox>Existe projetor</Checkbox>
          </Form.Item>

          <Form.Item shouldUpdate>
            {() =>
              form.getFieldValue("projetor") && (
                <>
                  <Form.Item name="projetor_funciona" valuePropName="checked">
                    <Checkbox>Está a funcionar</Checkbox>
                  </Form.Item>

                  <Form.Item name="hdmi" valuePropName="checked">
                    <Checkbox>HDMI disponível</Checkbox>
                  </Form.Item>

                  <Form.Item name="vga" valuePropName="checked">
                    <Checkbox>VGA disponível</Checkbox>
                  </Form.Item>
                </>
              )
            }
          </Form.Item>
        </Card>

        {/* INTERNET */}
        <Card type="inner" title="Internet">
          <Form.Item name="internet_cabo" valuePropName="checked">
            <Checkbox>Tem internet por cabo</Checkbox>
          </Form.Item>

          <Form.Item shouldUpdate>
            {() =>
              form.getFieldValue("internet_cabo") && (
                <Form.Item name="internet_funciona" valuePropName="checked">
                  <Checkbox>Internet está a funcionar</Checkbox>
                </Form.Item>
              )
            }
          </Form.Item>
        </Card>

        {/* SOM */}
        <Card type="inner" title="Som">
          <Form.Item name="som" valuePropName="checked">
            <Checkbox>Tem sistema de som</Checkbox>
          </Form.Item>

          <Form.Item shouldUpdate>
            {() =>
              form.getFieldValue("som") && (
                <Form.Item name="som_funciona" valuePropName="checked">
                  <Checkbox>Som está a funcionar</Checkbox>
                </Form.Item>
              )
            }
          </Form.Item>
        </Card>

        {/* OBS */}
        <Form.Item name="condicoes" label="Observações">
          <Input.TextArea placeholder="Ex: HDMI não funciona..." />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          💾 Guardar Registo
        </Button>
      </Form>
    </Card>
  );
}