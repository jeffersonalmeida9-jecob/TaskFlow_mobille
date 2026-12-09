import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Sobre() {
    return (
        <SafeAreaView style={styles.tela}>
            <ScrollView
                contentContainerStyle={styles.conteudo}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.cabecalho}>
                    <Text style={styles.titulo}>Sobre o TaskFlow</Text>
                    <Text style={styles.subtitulo}>
                        Organize suas tarefas de forma simples e eficiente.
                    </Text>
                </View>

                <View style={styles.cartao}>
                    <Text style={styles.tituloSecao}>
                        Sobre o projeto
                    </Text>

                    <Text style={styles.texto}>
                        Este projeto é uma aplicação de gerenciamento de
                        tarefas desenvolvida durante o curso de programação
                        Full Stack.
                    </Text>
                </View>

                <View style={styles.cartao}>
                    <Text style={styles.tituloSecao}>
                        Como funciona?
                    </Text>

                    <Text style={styles.texto}>
                        O sistema permite criar e organizar tarefas em um
                        quadro Kanban. Cada coluna possui um título que
                        indica em qual etapa a tarefa está.
                    </Text>

                    <Text style={styles.texto}>
                        As tarefas podem ser criadas, alteradas, excluídas
                        e movidas entre as diferentes colunas.
                    </Text>
                </View>

                <View style={styles.cartao}>
                    <Text style={styles.tituloSecao}>
                        Principais funcionalidades
                    </Text>

                    <View style={styles.listaItem}>
                        <Text style={styles.marcador}>✓</Text>
                        <Text style={styles.textoLista}>
                            Criar novas tarefas
                        </Text>
                    </View>

                    <View style={styles.listaItem}>
                        <Text style={styles.marcador}>✓</Text>
                        <Text style={styles.textoLista}>
                            Editar tarefas existentes
                        </Text>
                    </View>

                    <View style={styles.listaItem}>
                        <Text style={styles.marcador}>✓</Text>
                        <Text style={styles.textoLista}>
                            Excluir tarefas
                        </Text>
                    </View>

                    <View style={styles.listaItem}>
                        <Text style={styles.marcador}>✓</Text>
                        <Text style={styles.textoLista}>
                            Alterar a coluna das tarefas
                        </Text>
                    </View>

                    <View style={styles.listaItem}>
                        <Text style={styles.marcador}>✓</Text>
                        <Text style={styles.textoLista}>
                            Visualizar tarefas organizadas
                        </Text>
                    </View>
                </View>

                <View style={styles.cartao}>
                    <Text style={styles.tituloSecao}>
                        Objetivo
                    </Text>

                    <Text style={styles.texto}>
                        O objetivo do projeto é facilitar a organização
                        de tarefas e, ao mesmo tempo, colocar em prática
                        os conhecimentos de desenvolvimento Full Stack
                        aprendidos durante o curso.
                    </Text>
                </View>

                <Text style={styles.rodape}>
                    TaskFlow • Gerencie suas tarefas
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    conteudo: {
        padding: 24,
        paddingBottom: 40,
    },

    cabecalho: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 16,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1b9a50',
        textAlign: 'center',
    },

    subtitulo: {
        fontSize: 15,
        color: '#64748B',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 22,
    },

    cartao: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 18,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },

    tituloSecao: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#5d1b9a',
        marginBottom: 12,
    },

    texto: {
        fontSize: 15,
        color: '#475569',
        lineHeight: 24,
        marginBottom: 10,
        textAlign: 'justify',
    },

    listaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },

    marcador: {
        color: '#1b9a50',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 10,
    },

    textoLista: {
        fontSize: 15,
        color: '#475569',
        flex: 1,
    },

    rodape: {
        fontSize: 13,
        color: '#94A3B8',
        textAlign: 'center',
        marginTop: 8,
    },
});
