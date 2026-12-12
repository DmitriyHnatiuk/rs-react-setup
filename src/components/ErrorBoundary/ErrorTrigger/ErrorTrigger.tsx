import { useState } from 'react';
import { Button } from '../../Button/Button';

export default function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  function handleTrigger(): void {
    setShouldThrow(true);
  }

  if (shouldThrow) {
    throw new Error('Test error from ErrorTrigger');
  }

  return (
    <Button variant="danger" onClick={handleTrigger}>
      Trigger error
    </Button>
  );
}
