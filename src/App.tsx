import {useState} from 'react';
import {Button, Checkbox, Input, Radio, RadioGroup, TextArea} from './lib';

export default function App() {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [agree, setAgree] = useState(false);
  const [subscribe, setSubscribe] = useState(true);
  const [plan, setPlan] = useState('free');
  const [billing, setBilling] = useState('monthly');

  const indeterminate = name.length > 0 && name.length < 3;

  return (
    <main className="demo">
      <h1>form-ui demo</h1>

      <section>
        <h2>Button</h2>
        <Button onClick={() => alert('clicked')}>Click me</Button>
        <Button disabled>Disabled</Button>
        <Button type="submit" form="demo-form">
          Submit (form="demo-form")
        </Button>
      </section>

      <section>
        <h2>Input</h2>
        <label>
          name (min length 3):
          <Input
            value={name}
            onValueChange={setName}
            invalid={name.length > 0 && name.length < 3}
            placeholder="your name"
          />
        </label>
        <p>value: {JSON.stringify(name)}</p>

        <label>
          disabled:
          <Input value="locked" onValueChange={() => {}} disabled />
        </label>
      </section>

      <section>
        <h2>TextArea (autoResize)</h2>
        <TextArea value={bio} onValueChange={setBio} autoResize placeholder="type many lines..." rows={2} />
      </section>

      <section>
        <h2>Checkbox</h2>
        <Checkbox checked={agree} onCheckedChange={setAgree} label="agree" gap={6} />
        <Checkbox
          checked={subscribe}
          onCheckedChange={setSubscribe}
          indeterminate={indeterminate}
          label={`subscribe — indeterminate when name length 1-2 (${indeterminate ? 'on' : 'off'})`}
          gap={6}
        />
        <Checkbox
          checked={false}
          onCheckedChange={() => {}}
          label={<strong>label on the left</strong>}
          labelPosition="start"
          gap={8}
        />
        <Checkbox checked={true} onCheckedChange={() => {}} disabled label="disabled (checked)" gap={6} />
      </section>

      <section>
        <h2>Radio + RadioGroup</h2>
        <RadioGroup value={plan} onChange={setPlan}>
          <Radio value="free" label="Free" gap={6} />
          <Radio value="pro" label="Pro" gap={6} />
          <Radio value="team" label="Team" gap={6} />
        </RadioGroup>
        <p>plan: {plan}</p>

        <h3>label on start, group disabled</h3>
        <RadioGroup value={billing} onChange={setBilling} disabled>
          <Radio value="monthly" label="Monthly" labelPosition="start" gap={8} />
          <Radio value="yearly" label="Yearly" labelPosition="start" gap={8} />
        </RadioGroup>
      </section>

      <form
        id="demo-form"
        onSubmit={(e) => {
          e.preventDefault();
          alert('submitted');
        }}
      />
    </main>
  );
}
