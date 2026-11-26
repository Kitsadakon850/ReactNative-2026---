import { View } from 'react-native';
import Greeting from '@/components/Greeting';
export default function TestGreeting(){
    return (
      <View style={{alignItems: 'center', top: 50}}>
        <Greeting name='kitsadakon' lastname='aiduang' />
        <Greeting name='Jaina' lastname='Proudmoore' />
        <Greeting name='Valeera' lastname='Thorne' />
      </View>
    );
}
