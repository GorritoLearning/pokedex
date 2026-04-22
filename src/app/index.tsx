import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

interface basePokemon {
	name: string;
	url: string;
}
interface PokemonSearchResult {
	results: basePokemon[];
}
interface Pokemon {
	id: number;
	name: string;
	sprites: {
		back_default: string | null;
		back_female: string | null;
		back_shiny: string | null;
		back_shiny_female: string | null;
		front_default: string | null;
		front_female: string | null;
		front_shiny: string | null;
		front_shiny_female: string | null;
	};
	types: { type: { name: PokemonType } }[];
}

type PokemonType =
	| 'normal'
	| 'fire'
	| 'water'
	| 'electric'
	| 'grass'
	| 'ice'
	| 'fighting'
	| 'poison'
	| 'ground'
	| 'flying'
	| 'psychic'
	| 'bug'
	| 'rock'
	| 'ghost'
	| 'dragon'
	| 'dark'
	| 'steel'
	| 'fairy'
	| 'stellar'
	| 'unknown';

const colorsByType: Record<PokemonType, string> = {
	normal: '#A8A77A',
	fire: '#EE8130',
	water: '#6390F0',
	electric: '#F7D02C',
	grass: '#7AC74C',
	ice: '#96D9D6',
	fighting: '#C22E28',
	poison: '#A33EA1',
	ground: '#E2BF65',
	flying: '#A98FF3',
	psychic: '#F95587',
	bug: '#A6B91A',
	rock: '#B6A136',
	ghost: '#735797',
	dragon: '#6F35FC',
	dark: '#705746',
	steel: '#B7B7CE',
	fairy: '#D685AD',
	stellar: '#40B5A5', // Usually a turquoise/shimmering effect
	unknown: '#68A090',
};
export default function Index() {
	const [pokemons, setPokemons] = useState<Pokemon[]>([]);

	useEffect(() => {
		fetchPokemons();
	}, []);

	const fetchPokemons = async (): Promise<void> => {
		try {
			const response = await fetch('https://pokeapi.co/api/v2/pokemon/?limit=10');
			const data: PokemonSearchResult = await response.json();
			const { results }: PokemonSearchResult = data;

			// Fetch detailed info for each pokemon in parallel
			const detailedPokemons = await Promise.all(
				results.map(async (pokemon: basePokemon) => {
					const result = await fetch(pokemon.url);
					const details = await result.json();

					return details;
				})
			);
			setPokemons(detailedPokemons);
		} catch (error) {
			console.log(error);
		}
	};

	const missingPokemonImage: string =
		'https://miro.medium.com/v2/resize:fit:1400/1*kZW4nlRSLAMq0EA2EoKStg.png';

	return (
		<ScrollView contentContainerStyle={{ gap: 16, padding: 16 }}>
			{pokemons.map(({ id, name, sprites, types }: Pokemon) => {
				if (!id || !name || !sprites || !types) return null;
				return (
					<Link
						key={id}
						href={{ pathname: '/details', params: { name: name } }}>
						<View
							style={{
								backgroundColor: colorsByType[types[0].type.name] + 55,
								padding: 20,
								borderRadius: 20,
							}}>
							<Text style={styles.name}>{name}</Text>
							<Text style={styles.type}>{types[0].type.name}</Text>
							<View style={{ flexDirection: 'row' }}>
								<Image
									source={{
										uri: sprites.front_default ?? missingPokemonImage,
									}}
									style={{ width: 150, height: 150 }}
									alt={name}
								/>
								<Image
									source={{
										uri: sprites.back_default ?? missingPokemonImage,
									}}
									style={{ width: 150, height: 150 }}
									alt={name}
								/>
							</View>
						</View>
					</Link>
				);
			})}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	name: {
		fontSize: 28,
		fontWeight: 'bold',
		textAlign: 'center',
	},
	type: {
		fontSize: 20,
		fontWeight: 'bold',
		color: 'gray',
		textAlign: 'center',
	},
});
