import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CheckCircle,
  Circle,
  Inbox,
  Plus,
  Trash2,
  Sun,
  Moon,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
/* import { LinearGradient } from "expo-linear-gradient"; Use CSS gradient for header */

const STORAGE_KEY = "@taskflow_tasks";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

const Index = () => {
  const colorScheme = useColorScheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks);
    }
  }, [tasks]);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      Alert.alert("Error", "Failed to load tasks");
    } finally {
      setIsLoading(false);
    }
  };

  const saveTasks = async (tasksToSave: Task[]) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasksToSave)
      );
    } catch (error) {
      Alert.alert("Error", "Failed to save tasks");
    }
  };

  const addTask = () => {
    const trimmed = newTaskTitle.trim();

    if (!trimmed) {
      Alert.alert("Empty Task", "Please enter a task title");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: trimmed,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setNewTaskTitle("");
  };

  const toggleTaskCompletion = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (taskId: string, taskTitle: string) => {
    Alert.alert(
      "Delete Task",
      `Are you sure you want to delete "${taskTitle}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () =>
            setTasks((prev) =>
              prev.filter((t) => t.id !== taskId)
            ),
        },
      ]
    );
  };

  const markAllComplete = () => {
    if (tasks.length === 0) {
      Alert.alert("No Tasks", "Nothing to complete");
      return;
    }

    setTasks((prev) =>
      prev.map((task) => ({ ...task, completed: true }))
    );
  };

  const deleteAllCompleted = () => {
    const completed = tasks.filter((t) => t.completed);

    if (completed.length === 0) {
      Alert.alert("No Completed Tasks", "Nothing to delete");
      return;
    }

    Alert.alert(
      "Delete Completed Tasks",
      `Delete ${completed.length} completed task(s)?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () =>
            setTasks((prev) =>
              prev.filter((t) => !t.completed)
            ),
        },
      ]
    );
  };

  const clearAllTasks = () => {
    Alert.alert(
      "Clear All",
      "Delete ALL tasks permanently?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            setTasks([]);
            await AsyncStorage.removeItem(STORAGE_KEY);
          },
        },
      ]
    );
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gradient-to-b from-slate-50 to-gray-50 dark:from-slate-900 dark:to-slate-950">
        <ActivityIndicator size="large" color="taskflow-500" />
        <Text className="mt-3 text-gray-500 dark:text-gray-400 font-semibold text-lg animate-fadeIn">
          Loading tasks...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-b from-slate-50 via-white to-gray-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950 p-6">
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} /> 

      {/* Header */}
<View className="gradient-primary glass rounded-3xl p-8 mb-8 items-center shadow-glass animate-fadeIn">
        <Text className="text-5xl font-black text-white tracking-tight drop-shadow-lg">
          BAILEY_To-do-task
        </Text>
        <View className="flex-row mt-2 glass px-6 py-2 rounded-full shadow-glass">
          <Text className="text-white font-bold text-lg mr-4">
            {pending}
          </Text>
          <Text className="text-white/80 font-bold text-lg mr-4">•</Text>
          <Text className="text-white font-bold text-lg">
            {completed}
          </Text>
      </View>
    </View>

      {/* FAB Toggle Theme */}
      <View className="flex-row justify-end mb-8">
        <TouchableOpacity
          onPress={() => {}}
          className="glass p-3 rounded-2xl shadow-glass"
        >
          {colorScheme === 'dark' ? (
            <Sun size={24} color="taskflow-500" />
          ) : (
            <Moon size={24} color="taskflow-500" />
          )}
        </TouchableOpacity>
      </View>

      {/* FAB */}
      <TouchableOpacity
        onPress={() => setShowAddModal(true)}
        className="absolute bottom-24 right-6 w-20 h-20 gradient-primary rounded-4xl items-center justify-center shadow-2xl shadow-indigo-500/40 animate-bounceLight z-50"
        activeOpacity={0.8}
      >
        <Plus color="white" size={28} />
      </TouchableOpacity>

      {/* Buttons */}
      <View className="flex-row justify-between mb-8 gap-4">
        <TouchableOpacity
          onPress={markAllComplete}
          className="flex-1 gradient-success py-4 rounded-3xl items-center shadow-2xl shadow-emerald-500/25 btn-primary"
        >
          <Text className="text-white font-bold text-lg">
            Complete All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={deleteAllCompleted}
          className="flex-1 gradient-danger py-4 rounded-3xl items-center shadow-2xl shadow-rose-500/25"
        >
          <Text className="text-white font-bold text-lg">
            Clear Done
          </Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
{tasks.length === 0 ? (
        <View className="flex-1 justify-center items-center p-20">
          <View className="gradient-primary p-8 rounded-4xl shadow-2xl mb-6 animate-bounceLight">
            <Inbox size={80} color="white" />
          </View>
          <Text className="text-2xl font-bold text-gray-500 dark:text-gray-400 mb-2 animate-fadeIn">
            Your tasks will appear here
          </Text>
          <Text className="text-gray-400 text-center px-8 dark:text-gray-500">
            Add your first task with the + button
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View className="task-card">
              <TouchableOpacity
                onPress={() =>
                  toggleTaskCompletion(item.id)
                }
                className="mr-4 p-2 rounded-2xl bg-white/50 dark:bg-slate-700/50 transition-all"
              >
                {item.completed ? (
                  <CheckCircle size={28} color="#10b981" className="animate-bounceLight" />
                ) : (
                  <Circle size={28} color="taskflow-500" />
                )}
              </TouchableOpacity>

              <Text
                className={`flex-1 text-xl font-medium pr-4 ${
                  item.completed
                    ? "line-through text-gray-400 opacity-70 scale-95"
                    : "text-gray-900 dark:text-white"
                }`}
              >
                {item.title}
              </Text>

              <TouchableOpacity
                onPress={() =>
                  deleteTask(item.id, item.title)
                }
                className="p-3 rounded-2xl bg-rose-100 dark:bg-rose-900/50 hover:bg-rose-200 dark:hover:bg-rose-800 transition-all"
              >
                <Trash2 size={22} color="#ef4444" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {/* Footer */}
      {/* Add Task Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="overFullScreen"
        onRequestClose={() => setShowAddModal(false)}
      >
        <TouchableOpacity
          className="flex-1 bg-black/50 backdrop-blur-sm justify-center items-center"
          activeOpacity={1}
          onPress={() => setShowAddModal(false)}
        >
          <View className="glass-input w-11/12 max-w-md mx-4 p-8 rounded-3xl shadow-2xl animate-fadeIn">
            <Text className="text-2xl font-bold text-center mb-6 dark:text-white">
              Add New Task
            </Text>
            <TextInput
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
              placeholder="What needs to be done?"
              placeholderTextColor="#9CA3AF"
              className="w-full p-6 text-xl text-black dark:text-white rounded-3xl mb-6 glass"
              returnKeyType="done"
              onSubmitEditing={addTask}
              blurOnSubmit={false}
            />
            <TouchableOpacity
              onPress={addTask}
              className="w-full gradient-primary py-6 rounded-3xl items-center shadow-2xl shadow-indigo-500/40"
              activeOpacity={0.9}
            >
              <Text className="text-white font-bold text-xl">
                Create Task
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Footer */}
      {tasks.length > 0 && (
        <TouchableOpacity
          onPress={clearAllTasks}
          className="mb-24 w-full gradient-danger py-5 rounded-3xl items-center shadow-2xl shadow-rose-500/40"
        >
          <Text className="text-white font-bold text-xl">
            Clear All Tasks
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default Index;
