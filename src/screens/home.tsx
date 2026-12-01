import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { APP_NAME, TAGLINE } from '@/constants';
import { colors, space, type } from '@/theme';

const mascot = require('@/assets/images/mascot.png');

export function Home() {
  return (
    <View style={styles.screen}>
      <Image
        source={mascot}
        style={styles.mascot}
        contentFit="contain"
        accessibilityLabel="PainLess mascot"
      />
      <Text style={styles.wordmark}>{APP_NAME}</Text>
      <Text style={styles.tagline}>{TAGLINE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[3],
    paddingHorizontal: space[5],
    backgroundColor: colors.ground,
  },
  // The cutout is 332×415; 120px tall keeps its proportions (design system: ≥48px).
  mascot: { width: 96, height: 120 },
  wordmark: { ...type.display, color: colors.ink },
  tagline: { ...type.body, color: colors.inkMuted, textAlign: 'center' },
});
