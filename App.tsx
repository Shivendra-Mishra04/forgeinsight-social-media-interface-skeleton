// ForgeInsight Social: HOME + SEARCH (styled to the design) with working redirects.
// Mock data only. Replace each placeholder screen / mock list with the real feature later.
import React from 'react';
import {
  View,
  Text,
  Pressable,
  FlatList,
  ScrollView,
  TextInput,
  StyleSheet,
} from 'react-native';
import {
  NavigationContainer,
  NavigatorScreenParams,
  CompositeScreenProps,
  useRoute,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  createBottomTabNavigator,
  BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// ---------- 1. ROUTES (only place route names are written) ----------
const ROUTES = {
  TABS: 'Tabs',
  DM: 'Dm',
  STORY: 'StoryViewer',
  ADD_STORY: 'AddStory',
  POST: 'PostDetail',
  HOME: 'Home',
  SEARCH: 'Search',
  SERVER: 'Server',
  PROFILE: 'Profile',
} as const;

type TabParamList = {
  Home: undefined;
  Search: undefined;
  Server: undefined;
  Profile: undefined;
};
type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  Dm: undefined;
  StoryViewer: { storyUserId: number };
  AddStory: undefined;
  PostDetail: { postId: number };
};

// ---------- 2. COLORS ----------
const C = {
  bg: '#F3F5FB',
  card: '#FFFFFF',
  navy: '#1B1F7A',
  blue: '#2A5BD7',
  teal: '#19C3B1',
  border: '#E3E7F2',
  text: '#12163A',
  muted: '#6B7194',
  chip: '#E8ECFA',
};

// ---------- 3. MOCK DATA + STUBS (replace with real API calls later) ----------
const MOCK_STORIES = [
  { id: 1, name: 'Maya' },
  { id: 2, name: 'Noah' },
  { id: 3, name: 'Leila' },
  { id: 4, name: 'Theo' },
  { id: 5, name: 'Asha' },
];
const MOCK_POSTS = [
  { id: 1, name: 'Maya Rivera', handle: 'mayarivera', time: '24m', likes: 248, comments: 18, caption: 'Stayed out long enough for the sky to put on a show.', tag: '#AfterHours' },
  { id: 2, name: 'Noah Park', handle: 'noahpark', time: '1h', likes: 120, comments: 7, caption: 'Quiet streets after the rain.', tag: '#CityWalks' },
  { id: 3, name: 'Leila Haddad', handle: 'leilah', time: '3h', likes: 98, comments: 12, caption: 'New sketches from the studio.', tag: '#StudioNotes' },
];
const MOCK_TAGS = ['#AfterHours', '#CityWalks', '#StudioNotes'];
const MOCK_PEOPLE = [
  { id: 1, name: 'Alex Chen', handle: 'alexchen' },
  { id: 2, name: 'Leila Haddad', handle: 'leilah' },
  { id: 3, name: 'Theo Mason', handle: 'theom' },
];
// TODO (teammate): replace with the real unread DM count. Set to 0 to hide the dot.
const getDmUnreadCount = (): number => 1;

// ---------- 4. SMALL SHARED PIECES ----------
function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  return (
    <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[s.avatarText, { fontSize: size * 0.4 }]}>{name.charAt(0)}</Text>
    </View>
  );
}

function SectionRow({ title, right, big }: { title: string; right?: string; big?: boolean }) {
  return (
    <View style={s.sectionRow}>
      <Text style={big ? s.sectionBig : s.sectionTitle}>{title}</Text>
      {right ? <Text style={s.sectionRight}>{right}</Text> : null}
    </View>
  );
}

function PlaceholderScreen({ title, owner }: { title: string; owner: string }) {
  const route = useRoute();
  return (
    <View style={s.center}>
      <Text style={s.bigText}>{title}</Text>
      <Text style={s.body}>Route: {route.name}</Text>
      <Text style={s.body}>Params: {route.params ? JSON.stringify(route.params) : 'none'}</Text>
      <Text style={s.muted}>Owner: {owner} (empty for now)</Text>
    </View>
  );
}

const ServerScreen = () => <PlaceholderScreen title="Server" owner="TBD" />;
const ProfileScreen = () => <PlaceholderScreen title="Profile" owner="TBD" />;
const DmScreen = () => <PlaceholderScreen title="DM section" owner="teammate" />;
const PostDetailScreen = () => <PlaceholderScreen title="Post detail" owner="me" />;
const AddStoryScreen = () => <PlaceholderScreen title="Add story" owner="me" />;

function StoryViewerScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'StoryViewer'>) {
  return (
    <View style={s.flex}>
      <PlaceholderScreen title="Story viewer" owner="me" />
      <Pressable testID="story-close" style={s.closeBtn} onPress={() => navigation.goBack()}>
        <Text style={s.body}>X Close</Text>
      </Pressable>
    </View>
  );
}

// ---------- 5. HOME SCREEN ----------
type HomeProps = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

function HomeScreen({ navigation }: HomeProps) {
  const unread = getDmUnreadCount();

  const header = (
    <View>
      <View style={s.header}>
        <View style={s.logo}>
          <Ionicons name="sparkles" size={20} color="#fff" />
        </View>
        <Text style={s.title}>Social Media</Text>
        <Pressable
          testID="dm-button"
          accessibilityLabel="Direct messages"
          style={s.dmBtn}
          onPress={() => navigation.navigate(ROUTES.DM)}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={20} color={C.navy} />
          {unread > 0 && <View style={s.dot} />}
        </Pressable>
      </View>

      <SectionRow title="Stories" right="FROM YOUR CIRCLE" />
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={[{ id: 0, name: 'Add story' }, ...MOCK_STORIES]}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={s.storiesRow}
        renderItem={({ item }) => (
          <Pressable
            testID={item.id === 0 ? 'add-story' : `story-${item.id}`}
            accessibilityLabel={item.name}
            style={s.storyItem}
            onPress={() =>
              item.id === 0
                ? navigation.navigate(ROUTES.ADD_STORY)
                : navigation.navigate(ROUTES.STORY, { storyUserId: item.id })
            }
          >
            <View style={[s.storyRing, item.id === 0 && s.storyRingPlain]}>
              <Avatar name={item.id === 0 ? 'Me' : item.name} size={54} />
              {item.id === 0 && (
                <View style={s.plusBadge}>
                  <Ionicons name="add" size={12} color="#fff" />
                </View>
              )}
            </View>
            <Text style={s.storyName} numberOfLines={1}>{item.name}</Text>
          </Pressable>
        )}
      />

      <View style={s.feedTitleRow}>
        <Text style={s.sectionBig2}>Your feed</Text>
        <View style={s.followChip}>
          <Text style={s.followText}>Following</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={s.flex} edges={['top']}>
      <FlatList
        data={MOCK_POSTS}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            testID={`post-card-${item.id}`}
            style={s.postCard}
            onPress={() => navigation.navigate(ROUTES.POST, { postId: item.id })}
          >
            <View style={s.postTop}>
              <Avatar name={item.name} size={38} />
              <View style={s.flex}>
                <Text style={s.postName}>{item.name}</Text>
                <Text style={s.muted}>@{item.handle} · {item.time}</Text>
              </View>
              <Ionicons name="ellipsis-horizontal" size={18} color={C.muted} />
            </View>
            <View style={s.postImage}>
              <Ionicons name="image-outline" size={40} color="#8E96BF" />
            </View>
            <View style={s.actionsRow}>
              <View style={s.actionsLeft}>
                <View style={s.action}>
                  <Ionicons name="heart-outline" size={22} color={C.text} />
                  <Text style={s.body}>{item.likes}</Text>
                </View>
                <View style={s.action}>
                  <Ionicons name="chatbubble-outline" size={20} color={C.text} />
                  <Text style={s.body}>{item.comments}</Text>
                </View>
                <Ionicons name="paper-plane-outline" size={20} color={C.text} />
              </View>
              <Ionicons name="bookmark-outline" size={20} color={C.text} />
            </View>
            <Text style={s.caption}>{item.caption}</Text>
            <Text style={s.hashtag}>{item.tag}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

// ---------- 6. SEARCH / DISCOVER SCREEN ----------
type SearchProps = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

function SearchScreen({ navigation }: SearchProps) {
  return (
    <SafeAreaView style={s.flex} edges={['top']}>
      <ScrollView contentContainerStyle={s.searchPad} showsVerticalScrollIndicator={false}>
        <View style={s.searchHeader}>
          <View style={s.logo}>
            <Ionicons name="sparkles" size={20} color="#fff" />
          </View>
          <Text style={s.title}>Social Media</Text>
          <View style={s.dmBtn}>
            <Ionicons name="chatbubble-ellipses-outline" size={20} color={C.navy} />
          </View>
        </View>

        <Text style={s.discover}>Discover</Text>
        <Text style={s.subtitle}>Find people, posts, and new things to follow.</Text>

        <View style={s.searchBarRow}>
          <View style={s.searchBar}>
            <Ionicons name="search-outline" size={18} color={C.muted} />
            <TextInput
              testID="search-input"
              placeholder="Search people, posts, or servers"
              placeholderTextColor={C.muted}
              style={s.searchInput}
            />
          </View>
          <View style={s.filterBtn}>
            <Ionicons name="options-outline" size={20} color={C.text} />
          </View>
        </View>

        <SectionRow title="Trending now" right="TOPICS" />
        <View style={s.chipsRow}>
          {MOCK_TAGS.map((t, i) => (
            <View key={t} style={[s.chip, i === 0 && s.chipActive]}>
              <Text style={[s.chipText, i === 0 && s.chipTextActive]}>{t}</Text>
            </View>
          ))}
        </View>

        <SectionRow title="Explore posts" right="POPULAR TODAY" />
        <View style={s.grid}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Pressable
              key={n}
              testID={`explore-${n}`}
              style={s.gridTile}
              onPress={() => navigation.navigate(ROUTES.POST, { postId: n })}
            >
              <Ionicons name="image-outline" size={26} color="#8E96BF" />
            </Pressable>
          ))}
        </View>

        <SectionRow title="Suggested accounts" right="PEOPLE" />
        <View style={s.peopleRow}>
          {MOCK_PEOPLE.map((p) => (
            <View key={p.id} style={s.personCard}>
              <Avatar name={p.name} size={44} />
              <Text style={s.personName} numberOfLines={1}>{p.name}</Text>
              <Text style={s.muted} numberOfLines={1}>@{p.handle}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ---------- 7. NAVIGATORS ----------
const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TAB_ICONS: Record<string, [IconName, IconName]> = {
  Home: ['home', 'home-outline'],
  Search: ['search', 'search-outline'],
  Server: ['server', 'server-outline'],
  Profile: ['person', 'person-outline'],
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: C.navy,
        tabBarInactiveTintColor: C.muted,
        tabBarLabelStyle: { fontSize: 11 },
        tabBarStyle: { backgroundColor: '#fff', borderTopColor: C.border },
        tabBarIcon: ({ focused }) => (
          <View style={[s.tabPill, focused && s.tabPillActive]}>
            <Ionicons
              name={TAB_ICONS[route.name][focused ? 0 : 1]}
              size={20}
              color={focused ? '#fff' : C.muted}
            />
          </View>
        ),
      })}
    >
      <Tab.Screen name={ROUTES.HOME} component={HomeScreen} options={{ tabBarButtonTestID: 'tab-home' }} />
      <Tab.Screen name={ROUTES.SEARCH} component={SearchScreen} options={{ tabBarButtonTestID: 'tab-search' }} />
      <Tab.Screen name={ROUTES.SERVER} component={ServerScreen} options={{ tabBarButtonTestID: 'tab-server' }} />
      <Tab.Screen name={ROUTES.PROFILE} component={ProfileScreen} options={{ tabBarButtonTestID: 'tab-profile' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name={ROUTES.TABS} component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name={ROUTES.DM} component={DmScreen} options={{ title: 'Messages' }} />
          <Stack.Screen name={ROUTES.STORY} component={StoryViewerScreen} options={{ title: 'Story' }} />
          <Stack.Screen name={ROUTES.ADD_STORY} component={AddStoryScreen} options={{ title: 'Add story' }} />
          <Stack.Screen name={ROUTES.POST} component={PostDetailScreen} options={{ title: 'Post' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// ---------- 8. STYLES ----------
const s = StyleSheet.create({
  flex: { flex: 1, backgroundColor: C.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: C.bg },
  bigText: { fontSize: 26, fontWeight: '700', color: C.text },
  body: { color: C.text, fontSize: 14 },
  muted: { color: C.muted, fontSize: 12 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  searchHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  logo: { width: 40, height: 40, borderRadius: 12, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: '800', color: C.text },
  dmBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 7, right: 7, width: 8, height: 8, borderRadius: 4, backgroundColor: C.teal },

  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 14, marginBottom: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: C.text },
  sectionBig: { fontSize: 22, fontWeight: '800', color: C.text },
  sectionBig2: { fontSize: 20, fontWeight: '800', color: C.text },
  sectionRight: { fontSize: 11, fontWeight: '700', color: C.navy, letterSpacing: 0.5 },

  storiesRow: { paddingHorizontal: 12 },
  storyItem: { alignItems: 'center', width: 70, marginHorizontal: 4 },
  storyRing: { padding: 3, borderRadius: 40, borderWidth: 2.5, borderColor: C.blue },
  storyRingPlain: { borderColor: C.border },
  plusBadge: { position: 'absolute', right: 0, bottom: 0, width: 20, height: 20, borderRadius: 10, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.bg },
  storyName: { marginTop: 4, fontSize: 12, color: C.text },

  feedTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 18, marginBottom: 8 },
  followChip: { backgroundColor: C.chip, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 },
  followText: { color: C.navy, fontWeight: '600', fontSize: 12 },

  avatar: { backgroundColor: '#C9D1F2', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: C.navy, fontWeight: '700' },

  postCard: { backgroundColor: C.card, marginHorizontal: 16, marginBottom: 14, borderRadius: 16, borderWidth: 1, borderColor: C.border, padding: 12 },
  postTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  postName: { fontWeight: '700', fontSize: 15, color: C.text },
  postImage: { height: 220, borderRadius: 10, backgroundColor: '#3B4468', alignItems: 'center', justifyContent: 'center' },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  actionsLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  action: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  caption: { marginTop: 8, color: C.text, fontSize: 14 },
  hashtag: { marginTop: 4, color: C.navy, fontWeight: '600', fontSize: 13 },

  searchPad: { paddingHorizontal: 16, paddingBottom: 24 },
  discover: { fontSize: 32, fontWeight: '800', color: C.text, marginTop: 4 },
  subtitle: { color: C.muted, marginTop: 4, marginBottom: 14, fontSize: 14 },
  searchBarRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.card, borderRadius: 14, borderWidth: 1, borderColor: C.border, paddingHorizontal: 12, height: 46 },
  searchInput: { flex: 1, color: C.text, fontSize: 14 },
  filterBtn: { width: 46, height: 46, borderRadius: 14, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },

  chipsRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', paddingHorizontal: 16 },
  chip: { backgroundColor: C.chip, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 7 },
  chipActive: { backgroundColor: C.navy },
  chipText: { color: C.navy, fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: '#fff' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16 },
  gridTile: { width: '31.5%', aspectRatio: 1, borderRadius: 10, backgroundColor: '#C9CFE6', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },

  peopleRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16 },
  personCard: { flex: 1, backgroundColor: C.card, borderRadius: 14, borderWidth: 1, borderColor: C.border, padding: 10, alignItems: 'center', gap: 4 },
  personName: { fontWeight: '700', fontSize: 13, color: C.text },

  tabPill: { width: 56, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  tabPillActive: { backgroundColor: C.navy },

  closeBtn: { position: 'absolute', top: 16, right: 16, padding: 10, backgroundColor: C.chip, borderRadius: 8 },
});