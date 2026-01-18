import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity, Image, TextInput } from "react-native";
import { themeColors } from "../theme";
import { useNavigation } from '@react-navigation/native';
import { ArrowLeftIcon } from "react-native-heroicons/solid";

export default function SignUpScreen(){

    const navigation = useNavigation();

    return(
        <View className="flex-1" style={{backgroundColor: themeColors.bg}}>
            <SafeAreaView className="flex">
                <View className="flex-row justify-start mt-3">
                    <TouchableOpacity onPress={()=>navigation.goBack()} className="bg-yellow-400 p-2 rounded-tr-2xl rounded-bl-2xl ml-4 mt-3">
                        <ArrowLeftIcon size="20" color="black"/>
                    </TouchableOpacity>
                </View>
                <View className="flex-row justify-center mt-5">
                    <Image source={require('../assets/images/login.png')} style={{width: 250, height: 120}} />
                </View>
            </SafeAreaView>
            <View className="flex-1 bg-white px-8 pt-8" style={{borderTopLeftRadius:50, borderTopRightRadius:50}}>
                <View className="form space-y-2">
                    <View className="mb-3">
                        <Text className="text-gray-700 ml-2 mb-2">Full Name</Text>
                        <TextInput 
                            className="p-4 bg-gray-100 text-gray-700 rounded-2xl" 
                            value="john"
                            placeholder="Enter Email"
                        />
                    </View>
                    <View className="mb-3">
                        <Text className="text-gray-700 ml-2 mb-2">Email Address</Text>
                        <TextInput 
                            className="p-4 bg-gray-100 text-gray-700 rounded-2xl" 
                            value="john"
                            placeholder="Enter Email"
                        />
                    </View>
                    <View className="mb-5">
                        <Text className="text-gray-700 ml-2 mb-2">Password</Text>
                        <TextInput 
                            className="p-4 bg-gray-100 text-gray-700 rounded-2xl"
                            secureTextEntry 
                            value="john"
                            placeholder="Enter Email"
                        />
                    </View>
                    <TouchableOpacity className="py-3 bg-yellow-400 rounded-xl">
                        <Text className="font-xl font-bold text-center text-gray-700">Sign Up</Text>
                    </TouchableOpacity>
                </View>
                <Text className="text-xl text-gray-700 font-bold text-center py-5">
                    OR
                </Text>
                <View className="flex-row justify-center gap-14 mb-3">
                    <TouchableOpacity className="p-2 bg-gray-100 rounded-2xl">
                        <Image source={require('../assets/images/google.png')} className="w-10 h-10"/>
                    </TouchableOpacity>
                    <TouchableOpacity className="p-2 bg-gray-100 rounded-2xl">
                        <Image source={require('../assets/images/apple.png')} className="w-10 h-10"/>
                    </TouchableOpacity>
                    <TouchableOpacity className="p-2 bg-gray-100 rounded-2xl">
                        <Image source={require('../assets/images/facebook.png')} className="w-10 h-10"/>
                    </TouchableOpacity>
                </View>
                <View className="flex-row justify-center">
                    <Text className="text-gray-500 font-semibold">Already have an account?</Text>
                    <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
                        <Text className="text-yellow-500 font-semibold ms-1">Log In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}