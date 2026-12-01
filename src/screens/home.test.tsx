import { render, screen } from '@testing-library/react-native';

import { Home } from '@/screens/home';

test('shows the PainLess wordmark', async () => {
  await render(<Home />);
  expect(screen.getByText('PainLess')).toBeOnTheScreen();
});

test('shows the whole tagline', async () => {
  await render(<Home />);
  expect(
    screen.getByText('Therapeutic exercise that adapts to you.'),
  ).toBeOnTheScreen();
});

test('shows the mascot with an accessible label', async () => {
  await render(<Home />);
  expect(screen.getByLabelText('PainLess mascot')).toBeOnTheScreen();
});
