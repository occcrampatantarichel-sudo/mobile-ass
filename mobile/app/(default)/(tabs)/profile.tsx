import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { useAuth } from "@/contexts/auth-context";

export default function Profile() {
  const { logout, user } = useAuth();

  return (
    <View className="flex-1 bg-gray-100 items-center justify-center px-6">

      {/* Card */}
      <View className="w-full bg-white rounded-3xl p-6 items-center shadow-lg">

        {/* Profile Image */}
        {user?.image && (
          <Image
            source={{ uri: `http://127.0.0.1:8000/storage/${user.image}` }}
            style={{ width: 110, height: 110 }}
            className="rounded-full border-4 border-blue-500 mb-4"
          />
        )}

        {/* Name */}
        <Text className="text-2xl font-bold text-gray-800">
          {user?.name}
        </Text>

        {/* Email */}
        <Text className="text-gray-500 mt-1">
          {user?.email}
        </Text>

        {/* Divider */}
        <View className="w-full h-px bg-gray-200 my-5" />

        {/* Info Box */}
        <View className="w-full bg-gray-50 rounded-xl p-4 mb-4">
          <Text className="text-gray-600 text-center">
            Welcome back 👋
          </Text>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={logout}
          className="w-full h-12 rounded-xl bg-red-500 items-center justify-center active:opacity-80"
        >
          <Text className="text-white font-bold">
            Logout
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}