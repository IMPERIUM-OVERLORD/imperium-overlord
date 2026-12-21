function dadosDemo() {
  // 09/12/2026: cérebro limpo = só os 13 neurônios originais das regiões + os feixes entre elas.
  const agora = new Date().toISOString();
  const regioes = __REGIOES__;
  const entities = regioes.map(r => ({
    id: 'regiao:' + r.id, title: r.nome, type: 'Domain', domain: r.dominio, regiao: r.id,
    status: 'ativo', source: 'arquitetura', created_at: agora, updated_at: agora,
    description: r.papel, tags: ['região', r.dominio], metadata: { hub: true, ativacao: 9, funcao: r.funcao }
  }));
  const relations = __FEIXES__;
  return {
    gerado_em: agora,
    mudancas_nesta_consolidacao: 0,
    regioes,
    tipos: ['Domain'],
    entities,
    relations,
    resumo: { neuronios: entities.length, sinapses: relations.length, sugestoes: 0, fluxos_n8n: 0 },
    integridade: { orfaos: [], links_quebrados: [], duplicados_possiveis: [], tarefas_sem_projeto: [], documentos_sem_vinculo: [] }
  };
}
