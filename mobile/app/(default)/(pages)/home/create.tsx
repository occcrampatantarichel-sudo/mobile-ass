import {
  View,
  Text,
  Alert,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import axios from "@/api/axios";
import { useRouter } from "expo-router";

export default function Create() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<any>(null);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<{
    title?: string;
    image?: string;
    description?: string;
  }>({});

  const validate = () => {
    const newErrors: {
      title?: string;
      image?: string;
      description?: string;
    } = {};

    if (!title) newErrors.title = "Title is required.";
    if (!description) newErrors.description = "Description is required.";
    if (!image) newErrors.image = "Image is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access the media library is required.",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleCreateBlog = async () => {
    if (!validate()) return;

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);

      // ✅ convert blob URL to File for web
      const response = await fetch(image.uri);
      const blob = await response.blob();
      const file = new File([blob], "blog.jpg", { type: blob.type });
      formData.append("image", file);

      await axios.post("/create/blog", formData);

      // ✅ reset
      setTitle("");
      setDescription("");
      setImage(null);
      setErrors({});

      router.push("/(tabs)/home" as any);
    } catch (error: any) {
      alert(error.response?.data?.message ?? "Failed to create blog.");
    }
  };

  return (
    <View className="p-4 gap-4">

      {/* Title */}
      <View>
        <TextInput
          value={title}
          onChangeText={setTitle}
          className="h-12 px-4 border"
          placeholder="Enter title"
        />
        {errors.title && (
          <Text className="text-red-500 text-sm mt-1">{errors.title}</Text>
        )}
      </View>

      {/* Description */}
      <View>
        <TextInput
          value={description}
          onChangeText={setDescription}
          className="h-12 px-4 border"
          placeholder="Enter description"
        />
        {errors.description && (
          <Text className="text-red-500 text-sm mt-1">{errors.description}</Text>
        )}
      </View>

      {/* Image Picker */}
      <View>
        <TouchableOpacity
          onPress={pickImage}
          className="h-12 bg-blue-500 items-center justify-center"
        >
          <Text className="text-white">Browse Image</Text>
        </TouchableOpacity>
        {errors.image && (
          <Text className="text-red-500 text-sm mt-1">{errors.image}</Text>
        )}
      </View>

      {image && (
        <Image
          className="h-40"
          source={{ uri: image.uri }}
        />
      )}

      <TouchableOpacity
        onPress={handleCreateBlog}
        className="h-12 rounded-full bg-blue-500 items-center justify-center"
      >
        <Text className="text-white font-bold">Create Blog</Text>
      </TouchableOpacity>
    <TouchableOpacity
        onPress={router.back}
        className="h-12 rounded-full bg-pastel pink-500 items-center justify-center"
      >
        <Text className="text-white font-bold">balik sa balay</Text>
      </TouchableOpacity>
    </View> 
  );
}