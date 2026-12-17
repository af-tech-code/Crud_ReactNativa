import { Text, View, StyleSheet, TextInput, Pressable, FlatList } from "react-native";
import { SafeAreaView } from "react-native";
import { useState } from "react";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Ionicons from '@expo/vector-icons/Ionicons';


import { data } from '@/app/data/todos'

export default function Index() {
  const [todos, setTodos] = useState(data.sort((a, b) => b.id - a.id))
  const [text, setText] = useState('')

  const [isDark, setIsDark] = useState(true);
  const theme = isDark ? colors.dark : colors.light;
  const styles = createStyles(theme);

  const addTodo = () => {

    if (text.trim()) {
      setTodos(prevTodos => {
        const newId = prevTodos.length > 0 ? prevTodos[0].id + 1 : 1;

        return [
          { id: newId, title: text, completed: false },
          ...prevTodos
        ];
      });

      setText('');
    }
  };

  const pedding = todos.filter(todo => !todo.completed).length

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? {
      ...todo,
      completed: !todo.completed
    } : todo))
  }

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const renderItem = ({ item }) => {
    return (
      <View style={styles.todoItem}>
        <Pressable onPress={() => toggleTodo(item.id)}>
          <Ionicons
            name={item.completed ? "radio-button-on" : "radio-button-off"}
            size={24}
            color="#253666" />
        </Pressable>
        <Text
          style={[styles.todoText, item.completed && styles.completedText]}
          onPress={() => toggleTodo(item.id)}
        >
          {item.title}
        </Text>
        <Pressable onPress={() => removeTodo(item.id)}>
          <MaterialCommunityIcons
            name="delete-outline"
            size={24}
            color="red" />
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.logo}>Minhas Tarefas</Text>
          <Pressable onPress={() => setIsDark(prev => !prev)}>
            <MaterialCommunityIcons
              name={isDark ? "toggle-switch" : "toggle-switch-off"}
              size={36}
              color={theme.text}
            />
          </Pressable>
        </View>
        <View style={styles.cardPedding}>
          <Text style={styles.cardLabel}>
            {pedding} {pedding === 1 ? 'pendente' : 'pendentes'}
          </Text>
        </View>
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Add a new Todo..."
              placeholderTextColor={"gray"}
              value={text}
              onChangeText={setText}
              onSubmitEditing={addTodo}
            />
            <Pressable onPress={addTodo} style={styles.addButton}>
              <Text style={styles.addButtonText}> + Add </Text>
            </Pressable>
          </View>
        </View>
      </View>
      <FlatList
        data={todos}
        renderItem={renderItem}
        keyExtractor={todo => todo.id}
        contentContainerStyle={{ flexGrow: 1, padding: 16 }}
      />
    </SafeAreaView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: theme.background
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: theme.header
  },
  logo: {
    fontSize: 25,
    color: theme.text,
    fontWeight: 'bold'
  },
  cardPedding: {
    backgroundColor: theme.badge,
    borderRadius: 10,
    alignSelf: 'flex-start',
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  cardLabel: {
    fontSize: 14,
    color: theme.textMuted
  },
  inputContainer: {
    paddingTop: 40,
    width: '100%',
    maxWidth: 1024
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: theme.textMuted,
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 10,
    paddingRight: 6,
    paddingVertical: 4,
    backgroundColor: theme.header,
  },
  input: { flex: 1, fontSize: 18, marginRight: 10, minWidth: 0, color: theme.textInput },
  addButton: { backgroundColor: theme.primary, borderRadius: 10, padding: 10 },
  addButtonText: { fontSize: 18, color: '#FFFFFF' },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 7,
    paddingVertical: 18,
    paddingHorizontal: 10,
    borderColor: theme.border,
    borderWidth: 2,
    borderRadius: 10,
    width: '100%',
    maxWidth: 1024,
    marginBottom: 10,
    backgroundColor: theme.card,
  },
  todoText: { flex: 1, fontSize: 18, color: theme.text },
  completedText: { textDecorationLine: 'line-through', color: theme.completed },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  }
});

export const colors = {
  dark: {
    background: '#0D0E12',
    header: '#151720',
    card: '#171922',
    border: '#222533',
    text: '#FFFFFF',
    textInput: '#eff0f4',
    textMuted: '#73798C',
    completed: '#7A8299',
    badge: '#1D212E',
    primary: '#253666',
    placeholder: 'gray',
  },
  light: {
    background: '#F4F5F9',
    header: '#FFFFFF',
    card: '#FFFFFF',
    border: '#E1E4EE',
    text: '#12141C',
    textInput: '#12141C',
    textMuted: '#6B7185',
    completed: '#9AA1B5',
    badge: '#E8EBF5',
    primary: '#253666',
    placeholder: '#8A90A3',
  },
};