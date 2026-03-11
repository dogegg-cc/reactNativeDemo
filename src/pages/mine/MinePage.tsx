import { Text } from 'react-native'
import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function MinePage() {
  const navigation = useNavigation();
      useEffect(() => {
        navigation.setOptions({
          title: '我的',
          headerShown: false,
        });
      }, [navigation]);
  return (
    <SafeAreaView>
      <Text>MinePage</Text>
    </SafeAreaView>
  )
}
