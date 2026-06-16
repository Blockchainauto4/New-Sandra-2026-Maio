
import React from 'react';
import type { LocationItem } from './types';

export type LocationConfig = {
    heroTitle: React.ReactNode;
    heroSubtitle: React.ReactNode;
    seoTitle: string;
    seoDesc: string;
    locationsList?: LocationItem[];
};

export const LOCATION_CONFIGS: Record<string, LocationConfig> = {
    // HIGH-INTENT Landing Page
    'podologa-perto-de-mim': {
        heroTitle: <>Encontrou sua <span className="text-brand-secondary">Podóloga Perto de Mim</span></>,
        heroSubtitle: <p>Atendimento especializado no coração da Zona Sul, no <strong>Campo Belo</strong>. Acesso rápido para <strong>Moema, Brooklin e Itaim</strong>. Agende e alivie suas dores hoje mesmo.</p>,
        seoTitle: "Podóloga Perto de Mim em Campo Belo • Sandra Barreto • Atendimento Já",
        seoDesc: "Procurando podóloga perto de você? Dra. Sandra Barreto atende no Campo Belo e região com foco em alívio imediato de dores e unhas encravadas. Agende!"
    },
    // São Paulo Neighborhoods
    'moema': {
        heroTitle: <>Manicure e Podologia em <span className="text-brand-secondary">Moema</span></>,
        heroSubtitle: <p>Atendimento de referência para <strong>Unhas de Gel e Podologia</strong> em Moema e região do <strong>Shopping Ibirapuera</strong>. Biossegurança e conforto.</p>,
        seoTitle: "Podóloga em Moema • Sandra Barreto • Unha Encravada e Tratamentos",
        seoDesc: "Atendimento especializado em podologia e manicure para moradores de Moema. Tratamento de micose, calos e unhas de gel com biossegurança. Agende sua visita!"
    },
    'campo-limpo': {
        heroTitle: <>Podologia para o <span className="text-brand-secondary">Campo Limpo</span> e Região</>,
        heroSubtitle: <p>Sua saúde começa pelos pés! Atendimento de qualidade acessível para moradores do <strong>Campo Limpo, Vila das Belezas, Jardim Sul e Horto do Ypê</strong>. Livre-se da dor da unha encravada hoje mesmo.</p>,
        seoTitle: "Podóloga no Campo Limpo • Sandra Barreto • Saúde para seus Pés",
        seoDesc: "Podologia clínica atendendo a região do Campo Limpo e Jardim Sul. Especialista em tratamento de unhas e calosidades. Atendimento domiciliar disponível!"
    },
    'itaim': {
        heroTitle: <>Podologia e Unhas no <span className="text-brand-secondary">Itaim Bibi</span></>,
        heroSubtitle: <p>Excelência em cuidados com os pés e mãos para quem vive ou trabalha no <strong>Itaim Bibi</strong> e arredores. Biossegurança total e atendimento pontual.</p>,
        seoTitle: "Podóloga no Itaim Bibi • Sandra Barreto • Atendimento Especializado",
        seoDesc: "Cuidados profissionais para seus pés no Itaim Bibi. Especialista em podologia esportiva e tratamentos clínicos. Agende seu horário no consultório ou domicílio."
    },
    'brooklin': {
        heroTitle: <>Sua Manicure e Podóloga no <span className="text-brand-secondary">Brooklin</span></>,
        heroSubtitle: <p>Conforto e beleza para mãos e pés no coração do <strong>Brooklin</strong> e região da <strong>Berrini</strong>. Tratamentos estéticos e clínicos com especialista qualificada.</p>,
        seoTitle: "Podóloga no Brooklin • Sandra Barreto • Unhas de Gel e Podologia",
        seoDesc: "Tratamentos completos de podologia e estética no Brooklin. Unha encravada, calos e unhas de gel com especialista. Agende agora seu atendimento!"
    },
    'zona-sul': {
        heroTitle: <>Manicure e Podologia na <span className="text-brand-secondary">Zona Sul de SP</span></>,
        heroSubtitle: <p>Clínica bem localizada para quem busca <strong>"Manicure perto de mim"</strong>. Fácil acesso via Av. Roberto Marinho. Atendimento para <strong>Campo Belo, Moema e Região</strong>.</p>,
        seoTitle: "Podóloga na Zona Sul de SP • Sandra Barreto • Campo Belo e Região",
        seoDesc: "A melhor opção em podologia na Zona Sul. Atendimento no Campo Belo, Moema e Brooklin. Especialista em saúde dos pés e unhas. Agende sua consulta!"
    },
    'perto-de-mim': {
        heroTitle: <>Podóloga <span className="text-brand-secondary">Perto de Você</span></>,
        heroSubtitle: <p>Localização estratégica no <strong>Campo Belo</strong> with fácil acesso para <strong>Moema, Brooklin e Aeroporto</strong>. A clínica mais completa da região.</p>,
        seoTitle: "Podóloga Perto de Mim • Sandra Barreto • Atendimento no Campo Belo",
        seoDesc: "Encontre alívio para dores nos pés com a Dra. Sandra Barreto. Atendimento especializado próximo a você no Campo Belo, Moema e Brooklin. Agende!"
    },
    // Service-specific Landing Pages
    'unha-encravada-perto-de-mim': {
        heroTitle: <>Tratamento para <span className="text-brand-secondary">Unha Encravada</span> Perto de Você</>,
        heroSubtitle: <p>Alívio imediato da dor com técnicas especializadas. Atendimento de emergência para <strong>unha inflamada e infeccionada</strong> no Campo Belo, perto de Moema.</p>,
        seoTitle: "Tratamento de Unha Encravada em Campo Belo • Sandra Barreto • Alívio Já",
        seoDesc: "Dor na unha? Especialista em unha encravada com atendimento de emergência no Campo Belo e Zona Sul. Alívio imediato e técnicas indolores. Agende!"
    },
    'unha-de-gel-moema': {
        heroTitle: <>Unhas de Gel em <span className="text-brand-secondary">Moema</span></>,
        heroSubtitle: <p>Durabilidade e brilho para suas unhas com nossa técnica de <strong>esmaltação em gel e blindagem</strong>. Atendimento premium para a região de Moema, perto do <strong>Shopping Ibirapuera</strong>.</p>,
        seoTitle: "Unhas de Gel em Moema • Sandra Barreto • Blindagem e Esmaltação",
        seoDesc: "Unhas perfeitas e duradouras em Moema. Especialista em unhas de gel e blindagem com máxima biossegurança. Agende seu horário premium hoje!"
    },
    'reflexologia-brooklin': {
        heroTitle: <>Reflexologia Podal no <span className="text-brand-secondary">Brooklin</span></>,
        heroSubtitle: <p>Relaxe e reequilibre suas energias com uma sessão de <strong>reflexologia podal terapêutica</strong>. Alívio de estresse e dores para quem trabalha ou mora na região da <strong>Berrini e Brooklin</strong>.</p>,
        seoTitle: "Reflexologia Podal no Brooklin • Sandra Barreto • Bem-estar e Saúde",
        seoDesc: "Reduza o estresse e melhore sua saúde com reflexologia podal no Brooklin. Massagem terapêutica especializada para alívio de tensões. Agende sua sessão!"
    },
    'podologia-perto-de-mim-aberto-agora': {
        heroTitle: <>Podologia Perto de Mim: <span className="text-brand-secondary">Aberto Agora / Plantão Único</span></>,
        heroSubtitle: <p>Buscando atendimento imediato? Conte com a Dra. Sandra Barreto no <strong>Campo Belo</strong> para alívio rápido de dores, unha com pus, encravada ou inflamada. <strong>Horários flexíveis e encaixes rápidos de urgência hoje mesmo!</strong></p>,
        seoTitle: "Podologia Perto de Mim Aberto Agora • Sandra Barreto • Urgências Zona Sul SP",
        seoDesc: "Buscando podólogo aberto agora perto de você? Agende sua consulta com encaixe rápido de urgência com a Dra. Sandra Barreto no Campo Belo. Alívio de dor garantido!"
    },
    'podologia-perto-de-mim-bem-avaliada': {
        heroTitle: <>Clínica de Podologia <span className="text-brand-secondary">Mais Bem Avaliada no Google</span></>,
        heroSubtitle: <p>Sua saúde em mãos de quem os pacientes confiam! <strong>Nota 5.0 ⭐ no Google ratings</strong>. Atendimento humanizado, biossegurança rigorosa em autoclave e resultados garantidos no <strong>Campo Belo</strong> e Zona Sul.</p>,
        seoTitle: "Podóloga Perto de Mim Bem Avaliada • Sandra Barreto • Nota 5.0 ⭐",
        seoDesc: "Confira a opinião de quem já se tratou conosco. Clínica de podologia no Campo Belo classificada com avaliação máxima 5.0 ⭐ pelos pacientes do Google."
    },
    'micose-unha-perto-de-mim': {
        heroTitle: <>Tratamento Eficaz de <span className="text-brand-secondary">Micose de Unha</span> Perto de Você</>,
        heroSubtitle: <p>Recupere a saúde e beleza das suas unhas (onicomicose) com tratamento especializado, laserterapia e acompanhamento profissional no <strong>Campo Belo / Moema</strong>. Resultados rápidos e definitivos.</p>,
        seoTitle: "Tratamento de Micose de Unha em Campo Belo • Sandra Barreto • Laserterapia",
        seoDesc: "Acabe de vez com a micose de unha! Tratamentos modernos de alta eficácia com laserterapia na clínica da Dra. Sandra Barreto no Campo Belo. Agende sua consulta."
    },
    // National Guides (SEO Expansion)
    'parana': {
        heroTitle: <>Podologia Clínica no <span className="text-brand-secondary">Paraná</span></>,
        heroSubtitle: <p>Descubra as melhores práticas de tratamento podológico e acesse nossa rede de referências no <strong>Paraná (PR)</strong> e Região Sul. Central de informações Dra. Sandra Barreto.</p>,
        seoTitle: "Podologia no Paraná • Clínica e Especialistas de Referência",
        seoDesc: "Guia de excelência em podologia no Paraná. Informações sobre tratamento de unha encravada, micose e saúde dos pés para pacientes no PR."
    },
    'rio-de-janeiro': {
        heroTitle: <>Podologia de Referência no <span className="text-brand-secondary">Rio de Janeiro</span></>,
        heroSubtitle: <p>Informações e orientações fundamentais para a saúde dos pés no <strong>Rio de Janeiro (RJ)</strong>. Conheça protocolos avançados de biossegurança e terapia clínica.</p>,
        seoTitle: "Podologia no Rio de Janeiro • Tratamentos e Especialistas em RJ",
        seoDesc: "Busca um especialista em podologia no Rio de Janeiro? Conheça as melhores práticas clínicas e tratamentos de unha encravada no guia nacional."
    },
    'rio-grande-do-sul': {
        heroTitle: <>Cuidados Podológicos no <span className="text-brand-secondary">Rio Grande do Sul</span></>,
        heroSubtitle: <p>Guias de tratamento para o clima Sulista. Prevenção de frieiras, micoses e ressecamentos no <strong>Rio Grande do Sul (RS)</strong>.</p>,
        seoTitle: "Podologia no Rio Grande do Sul • Saúde para seus Pés no RS",
        seoDesc: "Orientações completas de podologia para moradores do Rio Grande do Sul. Cuide dos seus pés com as melhores práticas da região Sul do Brasil."
    },
    'goias': {
        heroTitle: <>Excelência em Podologia em <span className="text-brand-secondary">Goiás</span></>,
        heroSubtitle: <p>Acesse orientações avançadas para cuidados com pés diabéticos e podologia esportiva no estado de <strong>Goiás (GO)</strong>.</p>,
        seoTitle: "Podologia em Goiás • Especialistas e Clínicas Referência em GO",
        seoDesc: "Encontre informações de qualidade em podologia clínica. Tratamentos em Goiás para unha encravada, micoses e estética."
    },
    'distrito-federal': {
        heroTitle: <>Podologia Especializada no <span className="text-brand-secondary">Distrito Federal</span></>,
        heroSubtitle: <p>O maior portal de orientações podológicas, trazendo os melhores protocolos para pacientes no <strong>Distrito Federal (DF)</strong> e região Centro-Oeste.</p>,
        seoTitle: "Podologia no Distrito Federal • Saúde dos Pés em Brasília DF",
        seoDesc: "Informações valiosas sobre cuidados e tratamentos podológicos em Brasília e todo o Distrito Federal. Recupere a saúde dos seus pés."
    },
    // More localized services
    'manicure-campo-belo': {
        heroTitle: <>Manicure Premium no <span className="text-brand-secondary">Campo Belo</span></>,
        heroSubtitle: <p>Cuidado especializado com <strong>esmaltes importados e biossegurança</strong> em materiais descartáveis. Unhas mais fortes e belas para moradoras da região.</p>,
        seoTitle: "Manicure no Campo Belo • Esmaltação e Cuidado Premium",
        seoDesc: "Manicure especializada no Campo Belo. Agende sua sessão de esmaltação e cuticulagem com segurança e conforto na clínica da Dra. Sandra Barreto."
    },
    'spa-dos-pes-zona-sul': {
        heroTitle: <>Spa dos Pés na <span className="text-brand-secondary">Zona Sul de SP</span></>,
        heroSubtitle: <p>Hidratação profunda, massagem e relaxamento absoluto. O verdadeiro <strong>Spa dos Pés</strong> para revigorar após um longo dia de trabalho.</p>,
        seoTitle: "Spa dos Pés na Zona Sul • Sandra Barreto • Hidratação e Relaxamento",
        seoDesc: "Aproveite um momento de relaxamento exclusivo com nosso Spa dos Pés no Campo Belo, Zona Sul de SP. Hidratação, esfoliação e massagem."
    },
    // Problem-focused SEO Landing Pages
    'calo-infeccionado-alivio': {
        heroTitle: <>Tratamento para <span className="text-brand-secondary">Calo Infeccionado</span></>,
        heroSubtitle: <p>Sente dor intensa ao pisar? O <strong>calo inflamado ou infeccionado</strong> requer cuidado especializado urgente. Oferecemos alívio seguro com biossegurança no Campo Belo, SP.</p>,
        seoTitle: "Tratamento para Calo Infeccionado e Inflamado • Podologia SP",
        seoDesc: "Dor no calo? Tratamento podológico especializado para calos infeccionados e inflamados. Alívio rápido e seguro na Zona Sul de São Paulo."
    },
    'frieira-e-pe-de-atleta': {
        heroTitle: <>Tratamento Definitivo para <span className="text-brand-secondary">Frieira e Pé de Atleta</span></>,
        heroSubtitle: <p>Coceira, descamação e mau cheiro? A <strong>frieira (Tinea pedis)</strong> é uma infecção fúngica que precisa ser tratada corretamente. Agende sua avaliação.</p>,
        seoTitle: "Como Curar Frieira e Pé de Atleta • Tratamento Especializado",
        seoDesc: "Especialista em tratamento para frieiras crônicas, pé de atleta e infecções fúngicas. Recupere a saúde da sua pele com protocolos avançados."
    },
    'rachadura-nos-pes': {
        heroTitle: <>Cura para <span className="text-brand-secondary">Rachadura nos Pés</span></>,
        heroSubtitle: <p>Calcanhares ressecados, rachados e sangrando dolorosamente? O tratamento podológico de <strong>fissuras calcâneas</strong> devolve a hidratação e a elasticidade da sua pele.</p>,
        seoTitle: "Tratamento para Pés Rachados e Ressecados • Podóloga",
        seoDesc: "Acabe com a dor das rachaduras nos pés. Tratamento de hidratação profunda e remoção de calosidades no calcanhar com especialista."
    },
    'unhas-grossas-esclerose': {
        heroTitle: <>Tratamento de <span className="text-brand-secondary">Unhas Grossas (Onicogrifose)</span></>,
        heroSubtitle: <p>Unhas muito espessas, difíceis de cortar e com aspecto envelhecido? A <strong>onicogrifose</strong> pode ser tratada com desbaste técnico indolor na podologia.</p>,
        seoTitle: "Tratamento para Unhas Grossas e Deformadas • Podologia Clínica",
        seoDesc: "Desbaste técnico para unhas afetadas por onicogrifose. Volte a usar calçados com conforto. Avaliação especialista em SP."
    },
    'dor-no-calcanhar-fascite': {
        heroTitle: <>Alívio para <span className="text-brand-secondary">Dor no Calcanhar</span></>,
        heroSubtitle: <p>Sofrendo com as primeiras pisadas do dia? A dor no calcanhar (como <strong>fascite plantar e esporão</strong>) pode ser aliviada com palmilhas adequadas e orientações podológicas.</p>,
        seoTitle: "Dor no Calcanhar e Sola do Pé • Alívio e Orientação Podológica",
        seoDesc: "Sente dor no calcanhar ou na sola do pé? Conheça os tratamentos e cuidados recomendados pela podologia para fascite e esporão calcâneo."
    },
    'joanete-inflamado': {
        heroTitle: <>Cuidados para <span className="text-brand-secondary">Joanete Inflamado</span></>,
        heroSubtitle: <p>O atrito do calçado está causando dor e vermelhidão? Desenvolvemos estratégias de proteção (órteses de silicone) para aliviar a pressão no <strong>joanete (hálux valgo)</strong>.</p>,
        seoTitle: "Alívio para Joanete Inflamado e Dolorido • Podóloga",
        seoDesc: "Tratamento protetor e alívio de pressão para joanetes inflamados. Evite o atrito e caminhe sem dores. Marque sua avaliação."
    }
};
