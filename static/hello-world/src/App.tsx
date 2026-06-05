import {useEffect, useState} from 'react';
import {invoke} from '@forge/bridge';

function App() {
  const [data, setData] = useState<string | null>(null);

  useEffect(() => {
    invoke<string>('getText', {example: 'my-invoke-variable'}).then(setData);
  }, []);

  return (
    <div>
      {data ? data : 'Loading...'}
      dadada
    </div>
  );
}

export default App;
