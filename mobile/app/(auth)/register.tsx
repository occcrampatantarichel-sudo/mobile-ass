import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setPasswordConfirmation] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    password_confirmation?: string;
    image?: string;
  }>({});

  const validate = () => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      password_confirmation?: string;
      image?: string;
    } = {};

    if (!name) newErrors.name = "Name is required.";

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!password_confirmation) {
      newErrors.password_confirmation = "Please confirm your password.";
    } else if (password !== password_confirmation) {
      newErrors.password_confirmation = "Passwords do not match.";
    }
    if (!image) newErrors.image = "Image is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Permission to access gallery is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleRegister = async () => {
  if (!validate()) return;
  await register({ name, email, password, password_confirmation, image });
  alert("Registration successful! Please log in.");
  router.push("/login");  
};

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 items-center justify-center p-4">
        <View className="bg-white shadow-md p-4 w-full gap-4">
          <Text className="text-xl font-bold text-center">Register</Text>

          {/* Image Picker */}
<TouchableOpacity
  onPress={pickImage}
  className="h-12 px-4 border items-center justify-center"
>
  <Text>Pick Image</Text>
</TouchableOpacity>

{image && (
  <Image
    source={{ uri: image }}
    style={{ width: 100, height: 100 }}
  />
)}
{errors.image && (
  <Text className="text-red-500 text-sm mt-1">{errors.image}</Text>
)}

          {/* Name */}
          <View>
            <TextInput
              value={name}
              onChangeText={setName}
              className="h-12 px-4 border"
              placeholder="Name"
            />
            {errors.name && (
              <Text className="text-red-500 text-sm mt-1">{errors.name}</Text>
            )}
          </View>

          {/* Email */}
          <View>
            <TextInput
              value={email}
              onChangeText={setEmail}
              className="h-12 px-4 border"
              placeholder="Email"
              autoCapitalize="none"
            />
            {errors.email && (
              <Text className="text-red-500 text-sm mt-1">{errors.email}</Text>
            )}
          </View>

          {/* Password */}
          <View>
            <TextInput
              value={password}
              onChangeText={setPassword}
              className="h-12 px-4 border"
              placeholder="Password"
              secureTextEntry
            />
            {errors.password && (
              <Text className="text-red-500 text-sm mt-1">
                {errors.password}
              </Text>
            )}
          </View>

          {/* Confirm Password */}
          <View>
            <TextInput
              value={password_confirmation}
              onChangeText={setPasswordConfirmation}
              className="h-12 px-4 border"
              placeholder="Confirm password"
              secureTextEntry
            />
            {errors.password_confirmation && (
              <Text className="text-red-500 text-sm mt-1">
                {errors.password_confirmation}
              </Text>
            )}
          </View>

          <TouchableOpacity
            onPress={handleRegister}
            className="h-12 rounded-full bg-blue-500 items-center justify-center"
          >
            <Text className="text-white font-bold">Create an Account</Text>
          </TouchableOpacity>

          {/* Already have an account */}
          <View className="flex-row justify-center">
            <Text className="text-gray-500">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text className="text-green-500 font-bold"> Sign-in </Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}