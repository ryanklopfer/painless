import { StyleSheet, Text, View } from 'react-native';

import { APP_NAME, TAGLINE } from '@/constants';

export function Home() {
  return (
    <View style={styles.screen}>
      <Text>{APP_NAME}</Text>
      <Text>{TAGLINE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
