import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, type Href } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { theme } from "../theme";

type Assignment = {
	id: string;
	title: string;
	description: string;
	href: Href;
	icon: React.ComponentProps<typeof Ionicons>["name"];
};

const ASSIGNMENTS: Assignment[] = [
	{
		id: "1",
		title: "List Performance",
		description: "ScrollView vs FlatList with 1,000 items",
		href: "/list-perf",
		icon: "speedometer",
	},
	{
		id: "2",
		title: "Flexbox Layout",
		description: "Header, scrollable body and fixed footer (stock tabs)",
		href: "/stock",
		icon: "grid",
	},
	{
		id: "3",
		title: "Platform Styling",
		description: "Shadow on iOS, elevation on Android",
		href: "/platform-card",
		icon: "phone-portrait",
	},
	{
		id: "4",
		title: "Design Tokens",
		description: "theme.ts consumed by three components",
		href: "/themed-demo",
		icon: "color-palette",
	},
];

export default function HomeScreen() {
	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				contentContainerStyle={styles.content}
				showsVerticalScrollIndicator={false}
			>
				<Text style={styles.title}>
					Mobile Application Development Assignments
				</Text>
				<Text style={styles.subtitle}>
					Pick an assignment to open it.
				</Text>

				<View style={styles.list}>
					{ASSIGNMENTS.map((item) => (
						<Link key={item.id} href={item.href} asChild>
							<Pressable
								style={({ pressed }) => [
									styles.button,
									pressed && styles.buttonPressed,
								]}
								accessibilityRole="button"
								accessibilityLabel={`Assignment ${item.id}: ${item.title}`}
							>
								<View style={styles.badge}>
									<Text style={styles.badgeText}>
										{item.id}
									</Text>
								</View>

								<View style={styles.textWrap}>
									<Text style={styles.buttonTitle}>
										{item.title}
									</Text>
									<Text style={styles.buttonDesc}>
										{item.description}
									</Text>
								</View>
							</Pressable>
						</Link>
					))}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: theme.colors.background },
	content: { padding: theme.spacing.lg, paddingTop: theme.spacing.xl },
	title: {
		color: theme.colors.textPrimary,
		fontSize: 28,
		fontWeight: "800",
	},
	subtitle: {
		color: theme.colors.textSecondary,
		fontSize: theme.typography.body.fontSize,
		marginTop: theme.spacing.xs,
		marginBottom: theme.spacing.xl,
	},
	list: { gap: theme.spacing.md },
	button: {
		flexDirection: "row",
		alignItems: "center",
		gap: theme.spacing.md,
		backgroundColor: theme.colors.surface,
		borderRadius: theme.radius.lg,
		borderWidth: 1,
		borderColor: theme.colors.border,
		padding: theme.spacing.lg,
	},
	buttonPressed: {
		backgroundColor: theme.colors.surfaceAlt,
		borderColor: theme.colors.accent,
	},
	badge: {
		width: 40,
		height: 40,
		borderRadius: theme.radius.md,
		backgroundColor: theme.colors.accentDark,
		alignItems: "center",
		justifyContent: "center",
	},
	badgeText: {
		color: theme.colors.accent,
		fontSize: theme.typography.heading.fontSize,
		fontWeight: "800",
	},
	textWrap: { flex: 1, gap: 2 },
	buttonTitle: {
		color: theme.colors.textPrimary,
		fontSize: theme.typography.body.fontSize,
		fontWeight: "700",
	},
	buttonDesc: {
		color: theme.colors.textSecondary,
		fontSize: theme.typography.caption.fontSize,
	},
});
