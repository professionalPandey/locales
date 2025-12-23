import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function HomeScreen() {
  const { t, i18n } = useTranslation();

  const isEnglish = i18n.language.startsWith('en');

  const fixedTEn = i18n.getFixedT('en');
  const fixedTHi = i18n.getFixedT('hi');

  const toggleLanguage = () => {
    i18n.changeLanguage(isEnglish ? 'hi' : 'en');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('title')}</Text>
      <Text style={styles.desc}>{t('description')}</Text>

      <Button
        title={
          isEnglish ? fixedTHi('switchToHindi') : fixedTEn('switchToEnglish')
        }
        onPress={toggleLanguage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
  },
  desc: {
    fontSize: 16,
    marginBottom: 16,
  },
});
