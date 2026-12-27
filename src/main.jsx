import { computeAccessibleName } from 'dom-accessibility-api';
import { Select } from 'radix-ui';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <>
      <label htmlFor="colour">Colour</label>{' '}
      <Select.Root defaultOpen defaultValue="blue">
        <Select.Trigger id="colour">
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Content position="popper">
            <Select.Viewport>
              <Select.Item value="blue">
                <Select.ItemText>Blue</Select.ItemText>
              </Select.Item>
              <Select.Item value="red">
                <Select.ItemText>Red</Select.ItemText>
              </Select.Item>
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);

setTimeout(() => {
  const name = (role) =>
    JSON.stringify(computeAccessibleName(document.querySelector(`[role="${role}"]`)));
  document.getElementById('names').textContent =
    `Name of the trigger: ${name('combobox')}. Name of the listbox: ${name('listbox')}.`;
}, 1000);
