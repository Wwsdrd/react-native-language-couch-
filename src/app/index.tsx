import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";

import { images } from "@/constants/images";

export default function Index() {
  return (
    <ScrollView
      className="app-screen"
      contentContainerStyle={{ flexGrow: 1 }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View className="page">
        <View className="section">
          <Text className="section-title">Brand</Text>
          <View className="flex-row items-center justify-center gap-6 py-3">
            <Image
              source={images.linguaMascot}
              className="h-24 w-24"
              contentFit="contain"
            />
            <Text className="h1 text-[52px] leading-[62px]">Lingua</Text>
          </View>
        </View>

        <View className="section">
          <Text className="section-title">Colors</Text>

          <View className="gap-3">
            <Text className="h4 text-text-secondary">Primary</Text>
            <View className="flex-row flex-wrap gap-5">
              <View className="w-20 gap-2">
                <View className="swatch bg-lingua-purple" />
                <Text className="caption uppercase">Lingua Purple</Text>
                <Text className="caption">#6C4EF5</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-lingua-deep-purple" />
                <Text className="caption uppercase">Lingua Deep Purple</Text>
                <Text className="caption">#5B3BF6</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-lingua-blue" />
                <Text className="caption uppercase">Lingua Blue</Text>
                <Text className="caption">#4D8BFF</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-lingua-green" />
                <Text className="caption uppercase">Lingua Green</Text>
                <Text className="caption">#21C16B</Text>
              </View>
            </View>
          </View>

          <View className="gap-3">
            <Text className="h4 text-text-secondary">Semantic</Text>
            <View className="flex-row flex-wrap gap-5">
              <View className="w-20 gap-2">
                <View className="swatch bg-success" />
                <Text className="caption uppercase">Success</Text>
                <Text className="caption">#21C16B</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-warning" />
                <Text className="caption uppercase">Warning</Text>
                <Text className="caption">#FFC800</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-streak" />
                <Text className="caption uppercase">Streak</Text>
                <Text className="caption">#FF8A00</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-error" />
                <Text className="caption uppercase">Error</Text>
                <Text className="caption">#FF4D4F</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-info" />
                <Text className="caption uppercase">Info</Text>
                <Text className="caption">#4D8BFF</Text>
              </View>
            </View>
          </View>

          <View className="gap-3">
            <Text className="h4 text-text-secondary">Neutrals</Text>
            <View className="flex-row flex-wrap gap-5">
              <View className="w-20 gap-2">
                <View className="swatch bg-text-primary" />
                <Text className="caption uppercase">Text / Primary</Text>
                <Text className="caption">#0D132B</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-text-secondary" />
                <Text className="caption uppercase">Text / Secondary</Text>
                <Text className="caption">#6B7280</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-border" />
                <Text className="caption uppercase">Border</Text>
                <Text className="caption">#E5E7EB</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch bg-surface" />
                <Text className="caption uppercase">Surface</Text>
                <Text className="caption">#F6F7FB</Text>
              </View>
              <View className="w-20 gap-2">
                <View className="swatch border border-border bg-background" />
                <Text className="caption uppercase">Background</Text>
                <Text className="caption">#FFFFFF</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="section">
          <Text className="section-title">Typography</Text>

          <View className="gap-3">
            <Text className="h4 text-text-secondary uppercase">Font family</Text>
            <Text className="h1 text-[46px] leading-[55px]">Poppins</Text>
            <Text className="body-lg text-text-secondary">
              Poppins is a modern, geometric sans-serif typeface that provides
              excellent readability and a friendly personality.
            </Text>
          </View>

          <View className="gap-5">
            <View className="gap-1">
              <Text className="h1">H1</Text>
              <Text className="body-md">
                Page / Screen Title - 32px - Bold - 1.2
              </Text>
            </View>
            <View className="gap-1">
              <Text className="h2">H2</Text>
              <Text className="body-md">
                Section Title - 24px - SemiBold - 1.3
              </Text>
            </View>
            <View className="gap-1">
              <Text className="h3">H3</Text>
              <Text className="body-md">
                Card / Module Title - 20px - SemiBold - 1.3
              </Text>
            </View>
            <View className="gap-1">
              <Text className="h4">H4</Text>
              <Text className="body-md">Subheading - 16px - Medium - 1.4</Text>
            </View>
            <Text className="body-lg">
              Body Large - Important content - 16px - Regular - 1.6
            </Text>
            <Text className="body-md">
              Body Medium - Body text - 14px - Regular - 1.6
            </Text>
            <Text className="body-sm">
              Body Small - Supporting text - 13px - Regular - 1.6
            </Text>
            <Text className="caption">
              Caption - Labels, meta text - 11px - Regular - 1.4
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
