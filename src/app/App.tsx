// packages
import React, { useState } from 'react';
// contexts
import { useApp } from './context/app.context';
// api
import { getActiveTab, getSelection, parsePage } from './api/extension-api';

type AppProps = {
  mode: 'popup' | 'sidepanel' | 'floating';
};

export default function App({ mode }: AppProps) {
  // hooks
  const { value, setValue } = useApp();
  // states
  const [result, setResult] = useState<unknown>(null);

  async function inspectPage() {
    setResult(await parsePage({ includeText: false }));
  }

  async function inspectSelection() {
    setResult(await getSelection());
  }

  async function inspectTab() {
    setResult(await getActiveTab());
  }

  return (
    <main className={`app app--${mode}`}>
      <h1>Extension Starter</h1>
      <p>Current interface: {mode}</p>

      <label>
        Example app state
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder='Type something'
        />
      </label>

      <div className='actions'>
        <button onClick={inspectPage}>Parse page</button>
        <button onClick={inspectSelection}>Get selection</button>
        <button onClick={inspectTab}>Get active tab</button>
      </div>

      <pre>{JSON.stringify(result, null, 2)}</pre>
    </main>
  );
}