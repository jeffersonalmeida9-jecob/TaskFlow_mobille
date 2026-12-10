import { useState } from 'react';
import { Image, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View, ActivityIndicator, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../../../api';
import { useAuth } from '../../contextos/AuthContext';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
    const { login } = useAuth();
    const [carregando, setCarregando] = useState(false);
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erro, setErro] = useState('');

    const navigation = useNavigation();

    function entrar() {
        if (email.trim() === '' || senha === '') {
            setErro('Preencha o e-mail e a senha.');
            return;
        }
        setErro('');
        console.log('Entrando com', email);
    }

    async function entrar() {
        if (email.trim() === '' || senha === '') {
            setErro('Preencha o e-mail e a senha.');
            return;
        }
        setErro('');
        setCarregando(true);
        try {
            const resposta = await api.post('/auth/login', {
                email: email.trim(),
                senha,
            });
            const { token, usuario } = resposta.data;
            await login(usuario, token);
        } catch (e) {
            setErro(mensagensDeErro(e).join('\n'));
        } finally {
            setCarregando(false);
        }
    }

    return (
        <SafeAreaView style={styles.tela}>
            <KeyboardAvoidingView behavior="padding" style={styles.conteudo}>
                <Pressable
                    onPress={() => navigation.navigate('Sobre')}
                    accessibilityRole="button"
                    accessibilityLabel="Ir para a tela Sobre"
                >
                    <Image source={require('../../../assets/Gemini_Generated_Image_uscsqauscsqauscs.png')} style={styles.logo}/>
                </Pressable>
                <Text style={styles.titulo}>TaskFlow</Text>
                <Text style={styles.subtitulo}>Gerencie suas tarefas</Text>
                <Text style={styles.rotulo}>E-mail-1</Text>
                <TextInput
                    style={styles.campo}
                    placeholder="seu@email.com"
                    value={email}
                    onChangeText={(texto) => {setEmail(texto); setErro('');}}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                />
                <Text style={styles.rotulo}>Senha</Text>
                <View style={styles.linhaSenha}>
                    <TextInput
                        style={[styles.campo, styles.campoSenha]}
                        placeholder="Sua senha"
                        value={senha}
                        onChangeText={(texto) => {setSenha(texto); setErro('');}}
                        secureTextEntry={!mostrarSenha}
                        autoCapitalize="none"
                    />
                    <Pressable
                        onPress={() => setMostrarSenha(!mostrarSenha)}
                        accessibilityRole="button"
                        style={styles.botaoOlho}
                        >
                        <Text style={styles.textoOlho}>
                            {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                        </Text>
                    </Pressable>
                </View>
                {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
                <Pressable
                    onPress={entrar}
                    disabled={carregando}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                        styles.botao,
                        (email.trim() === '' || senha === '') && styles.botaoDesabilitado,
                        pressed && styles.botaoPressionado,
                    ]}
                >
                    {carregando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.textoBotao}>Entrar</Text>
                    )}
                </Pressable>
                <Pressable
                    onPress={() => console.log('Esqueci minha senha')}
                    accessibilityRole="button"
                    style={styles.botaoEsqueciSenha}
                >
                <Text style={styles.textoEsqueciSenha}>
                    Esqueci minha senha
                </Text>
                </Pressable>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    tela: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    conteudo: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },

    logo: {
        width: 175,
        height: 175,
        alignSelf: 'center',
        marginBottom: 12,
    },

    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1b9a50',
        textAlign: 'center',
    },

    subtitulo: {
        fontSize: 15,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 16,
    },

    rotulo: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1E293B',
        marginTop: 16,
        marginBottom: 6,
    },

    campo: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
    },

    linhaSenha: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    campoSenha: {
        flex: 1,
    },

    botaoOlho: {
        paddingHorizontal: 8,
        paddingVertical: 12,
    },

    textoOlho: {
        color: '#6b1b9a',
        fontWeight: 'bold',
    },

    erro: {
        color: '#B91C1C',
        marginTop: 12,
    },

    botao: {
        backgroundColor: '#5d1b9a',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 24,
    },

    botaoPressionado: {
        backgroundColor: '#4a167a',
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },

    botaoEsqueciSenha: {
        alignItems: 'center',
        marginTop: 18,
    },

    textoEsqueciSenha: {
        color: '#2563EB',
        fontSize: 14,
        fontWeight: '600',
    },

    botaoDesabilitado: {
        opacity: 0.5,
    },
});