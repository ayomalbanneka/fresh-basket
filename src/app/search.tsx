import AppText from "@/components/AppText";
import CategoryChip from "@/components/CategoryChip";
import EmptyState from "@/components/EmptyState";
import Icon from "@/components/Icon";
import IconButton from "@/components/IconButton";
import ProductGrid from "@/components/ProductGrid";
import ProductImage from "@/components/ProductImage";
import ResultBar from "@/components/ResultBar";
import SearchField from "@/components/SearchField";
import SearchRow from "@/components/SearchRow";
import { categories } from "@/data/products";
import { popularSearches } from "@/data/search";
import { useCatalog } from "@/hooks/useProducts";
import { useShopStore } from "@/store/useShopStore";
import { colors } from "@/theme/colors";
import { formatPrice } from "@/utils/format";
import { capitalise, searchProducts, suggest } from "@/utils/search";
import { sortKeys, sortLabels, sortProducts, type SortKey } from "@/utils/sort";
import { useRouter } from "expo-router";
import { useRef, useState, type ComponentRef, type ReactNode } from "react";
import { Keyboard, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Highlight({ text, match }: { text: string; match: string }) {
  const i = text.indexOf(match);
  if (i < 0) {
    return (
      <AppText variant="bodyLg" tone="secondary">
        {text}
      </AppText>
    );
  }
  return (
    <AppText variant="bodyLg" tone="secondary">
      {text.slice(0, i)}
      <Text className="font-jakarta-bold text-ink">
        {text.slice(i, i + match.length)}
      </Text>
      {text.slice(i + match.length)}
    </AppText>
  );
}

export default function Search() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const recents = useShopStore((s) => s.recentSearches);
  const addRecent = useShopStore((s) => s.addRecent);
  const removeRecent = useShopStore((s) => s.removeRecent);
  const clearRecents = useShopStore((s) => s.clearRecents);

  const products = useCatalog();

  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState<SortKey>("popular");

  const goBack = () => (router.canGoBack() ? router.back() : router.replace("/"));

  const run = (term: string) => {
    const t = term.trim();
    if (!t) return;
    setQuery(t);
    setSubmitted(t);
    setFilter("All");
    setSort("popular");
    addRecent(t);
    Keyboard.dismiss();
  };

  const clear = () => {
    setQuery("");
    setSubmitted(null);
    inputRef.current?.focus();
  };

  const fillField = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const nextSort = () =>
    setSort(sortKeys[(sortKeys.indexOf(sort) + 1) % sortKeys.length]);

  const isResults = submitted !== null;
  const q = query.trim().toLowerCase();
  const found = submitted ? searchProducts(products, submitted) : [];

  let content: ReactNode;

  if (isResults && found.length === 0) {
    const words = submitted.toLowerCase().split(/\s+/);
    const broader = words.filter((w) => w.length > 2 && searchProducts(products, w).length > 0);
    const alternatives = (broader.length > 0 ? broader : popularSearches).slice(0, 3);

    content = (
      <EmptyState
        icon="search"
        tone="neutral"
        title={`No results for “${submitted}”`}
        description={
          broader.length > 0
            ? `Check the spelling or try a more general word, like ${broader[0]}.`
            : "Check the spelling or try a different word."
        }
        actionLabel="Clear search"
        actionVariant="secondary"
        onAction={clear}
      >
        <View className="flex-row flex-wrap justify-center gap-2">
          {alternatives.map((w) => (
            <CategoryChip key={w} label={capitalise(w)} onPress={() => run(w)} />
          ))}
        </View>
      </EmptyState>
    );
  } else if (isResults) {
    const chips = [
      "All",
      ...categories.filter((c) => found.some((p) => p.category === c)),
      "Organic",
      "Under Rs. 1,000",
    ];
    const items = sortProducts(
      found.filter(
        (p) =>
          filter === "All" ||
          (filter === "Organic"
            ? p.organic
            : filter === "Under Rs. 1,000"
              ? p.price < 1000
              : p.category === filter),
      ),
      sort,
    );

    content = (
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-4 px-4 pb-6 pt-1"
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          className="-mx-4"
          contentContainerClassName="gap-2 px-4"
        >
          {chips.map((c) => (
            <CategoryChip
              key={c}
              label={c}
              selected={c === filter}
              onPress={() => setFilter(c)}
            />
          ))}
        </ScrollView>

        <ResultBar
          count={items.length}
          label={`${items.length} ${items.length === 1 ? "result" : "results"} for “${submitted}”`}
          sortLabel={sort === "popular" ? "Best match" : sortLabels[sort]}
          onPressSort={nextSort}
        />

        {items.length > 0 ? (
          <ProductGrid items={items} />
        ) : (
          <AppText tone="secondary">Nothing matches these filters.</AppText>
        )}
      </ScrollView>
    );
  } else if (q === "") {
    content = (
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-4 px-4 pb-6 pt-2"
      >
        {recents.length > 0 ? (
          <View>
            <View className="h-[44px] flex-row items-center justify-between">
              <AppText variant="h3">Recent searches</AppText>
              <Pressable
                onPress={clearRecents}
                accessibilityRole="button"
                className="h-[44px] justify-center pl-2"
              >
                <AppText variant="bodyStrong" tone="brand">
                  Clear
                </AppText>
              </Pressable>
            </View>
            {recents.map((r) => (
              <SearchRow
                key={r}
                icon="clock"
                trailing="close"
                trailingLabel={`Remove ${r} from recent searches`}
                onPress={() => run(r)}
                onTrailingPress={() => removeRecent(r)}
              >
                <AppText variant="bodyLg">{r}</AppText>
              </SearchRow>
            ))}
          </View>
        ) : null}

        <View className="gap-3">
          <AppText variant="h3">Popular right now</AppText>
          <View className="flex-row flex-wrap gap-2">
            {popularSearches.map((p) => (
              <CategoryChip key={p} label={p} onPress={() => run(p)} />
            ))}
          </View>
        </View>
      </ScrollView>
    );
  } else {
    const suggestions = suggest(products, q);
    const top = searchProducts(products, q)[0];

    content = (
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-4 px-4 pb-6 pt-2"
      >
        <View>
          {suggestions.map((s) => (
            <SearchRow
              key={s}
              icon="search"
              trailing="upLeft"
              trailingLabel={`Use ${s} in the search field`}
              onPress={() => run(s)}
              onTrailingPress={() => fillField(s)}
            >
              <Highlight text={s} match={q} />
            </SearchRow>
          ))}
        </View>

        {top ? (
          <>
            <AppText variant="h3">Top match</AppText>
            <Pressable
              onPress={() =>
                router.push({ pathname: "/product/[id]", params: { id: top.id } })
              }
              accessibilityRole="button"
              className="flex-row items-center gap-3 rounded-lg border border-line bg-canvas p-[13px] active:bg-subtle"
            >
              <View className="h-14 w-14 items-center justify-center rounded-md bg-subtle">
                <ProductImage product={top} size={40} />
              </View>
              <View className="flex-1">
                <AppText variant="bodyStrong">{top.name}</AppText>
                <AppText tone="secondary">
                  {top.unit} · {formatPrice(top.price)}
                </AppText>
              </View>
              <Icon name="chevRight" size={20} color={colors.inkSecondary} />
            </Pressable>
          </>
        ) : null}
      </ScrollView>
    );
  }

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <View className="h-16 flex-row items-center gap-2 px-4">
        {isResults ? (
          <IconButton icon="chevLeft" label="Go back" onPress={goBack} />
        ) : null}

        <SearchField
          value={query}
          onChangeText={setQuery}
          onSubmit={() => run(query)}
          onClear={clear}
          onFocus={() => {
            if (isResults) setSubmitted(null);
          }}
          inputRef={inputRef}
          autoFocus={!isResults}
        />

        {!isResults ? (
          <Pressable
            onPress={goBack}
            accessibilityRole="button"
            className="h-[44px] justify-center px-2"
          >
            <AppText variant="bodyStrong" tone="brand">
              Cancel
            </AppText>
          </Pressable>
        ) : null}
      </View>

      {content}
    </View>
  );
}