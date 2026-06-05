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
      HMd ya rabi go go go go go
    </div>
  );
}

export default App;
