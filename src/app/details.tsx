import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
const Details = () => {
	const { name } = useLocalSearchParams();
	console.log(useLocalSearchParams());

	return (
		<ScrollView>
			<View></View>
			<Text>{name}</Text>
		</ScrollView>
	);
};
export default Details;

const styles = StyleSheet.create({});
