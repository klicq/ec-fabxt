import GuidedTour, { type Stop } from './GuidedTour';

function stops(it: boolean): Stop[] {
  const t = (en: string, italian: string) => (it ? italian : en);
  return [
    {
      chapter: t('Factory floor', 'Stabilimento'),
      target: 'output',
      title: t('Compare output with plan', 'Confronta piano e risultati'),
      text: t(
        'Managers can see when production falls behind the plan and decide which orders need a closer look.',
        'Il confronto tra produzione prevista ed effettiva aiuta a individuare gli ordini da approfondire.',
      ),
    },
    {
      chapter: t('Factory floor', 'Stabilimento'),
      target: 'equipment',
      title: t('Check available capacity', 'Capacità disponibile'),
      text: t(
        'Compare machine states with output by line to see which part of the factory needs attention.',
        'Confronta gli stati delle macchine con i volumi per linea per individuare i reparti da controllare.',
      ),
    },
    {
      chapter: t('Factory floor', 'Stabilimento'),
      target: 'activity',
      title: t('Catch up on the shift', 'Passaggio di turno'),
      text: t(
        'Recent inspections and quality events give the incoming team a short list of records to check.',
        'Controlli recenti e segnalazioni di qualità indicano al turno in arrivo quali schede verificare.',
      ),
    },
    {
      chapter: t('Factory floor', 'Stabilimento'),
      target: 'alerts',
      title: t('Follow up on alerts', 'Avvisi da verificare'),
      text: t(
        'The bell links overdue maintenance and open quality issues to their registers.',
        'La campanella porta dagli avvisi agli elenchi delle manutenzioni scadute e delle non conformità aperte.',
      ),
    },
    {
      chapter: t('Production', 'Produzione'),
      target: 'filters',
      title: t('Find an order', 'Trova un ordine'),
      text: t(
        'Search and filter the register by status or line. The search at the top also finds records across departments.',
        'Cerca e filtra per stato o linea. La ricerca in alto trova anche le schede di altri reparti.',
      ),
    },
    {
      chapter: t('Production', 'Produzione'),
      target: 'create',
      title: t('Keep registers up to date', 'Aggiorna i registri'),
      text: t(
        'Add a record here or open one to edit it. Export a CSV when another team needs the register.',
        'Crea una scheda o aprine una per modificarla. Esporta il registro in CSV per condividerlo con altri reparti.',
      ),
    },
    {
      chapter: t('Production', 'Produzione'),
      target: 'plan',
      title: t('Plan production', 'Pianifica la produzione'),
      text: t(
        'Set the product, quantity, machine and dates together so planners can check the assignment before saving.',
        'Indica prodotto, quantità, macchina e date per verificare l’assegnazione prima di salvare.',
      ),
    },
    {
      chapter: t('Production', 'Produzione'),
      target: 'progress',
      title: t('Check production progress', 'Verifica l’avanzamento'),
      text: t(
        'Record completed units against the planned quantity to see how much of this order remains.',
        'Registra le unità completate e confrontale con quelle previste per vedere quanto resta da produrre.',
      ),
    },
    {
      chapter: t('Production', 'Produzione'),
      target: 'spec',
      title: t('Check the specification', 'Verifica le specifiche'),
      text: t(
        'The assigned machine and product requirements stay with the order for the next inspection.',
        'Macchina assegnata e requisiti del prodotto restano associati all’ordine per il controllo successivo.',
      ),
    },
    {
      chapter: t('Quality', 'Qualità'),
      target: 'trend',
      title: t('Monitor acceptance', 'Andamento della qualità'),
      text: t(
        'The weekly trend helps the quality team spot a change in acceptance before investigating individual inspections.',
        'La serie settimanale aiuta a individuare variazioni nel tasso di accettazione prima di esaminare i singoli controlli.',
      ),
    },
    {
      chapter: t('Quality', 'Qualità'),
      target: 'inspection',
      title: t('Examine a failed inspection', 'Esamina un controllo fallito'),
      text: t(
        'Check rejected quantities and observations. If a failed inspection has no linked nonconformity report, the inspector can create one here.',
        'Verifica quantità scartate e osservazioni. Se manca un rapporto di non conformità per un controllo fallito, puoi crearlo qui.',
      ),
    },
    {
      chapter: t('Quality', 'Qualità'),
      target: 'kanban',
      title: t('Organize nonconformities', 'Organizza le non conformità'),
      text: t(
        'Switch between table and board to see which reports still need investigation and which have reached closure.',
        'Passa dalla tabella alla bacheca per distinguere i casi da esaminare da quelli già chiusi.',
      ),
    },
    {
      chapter: t('Quality', 'Qualità'),
      target: 'cause',
      title: t('Document the nonconformity', 'Documenta la non conformità'),
      text: t(
        'The defect record separates immediate containment of the affected lot from the underlying cause and eventual resolution.',
        'La scheda distingue il contenimento immediato del lotto interessato dalla causa del difetto e dalla soluzione.',
      ),
    },
    {
      chapter: t('Quality', 'Qualità'),
      target: 'workflow',
      title: t('Decide what happens next', 'Scegli il passo successivo'),
      text: t(
        'Start a linked corrective action from the investigation. Track the case through verification and closure.',
        'Avvia un’azione correttiva collegata all’indagine. Segui il caso fino alla verifica e alla chiusura.',
      ),
    },
    {
      chapter: t('Quality', 'Qualità'),
      target: 'action',
      title: t('Verify the remedy', 'Verifica la soluzione'),
      text: t(
        'A linked action records what should change and the verification result. Reviewers can distinguish completed work from a confirmed fix.',
        'L’azione collegata descrive l’intervento e l’esito della verifica. Si distingue così il lavoro svolto dalla soluzione verificata.',
      ),
    },
    {
      chapter: t('Quality', 'Qualità'),
      target: 'history',
      title: t('Trace the follow-up', 'Ricostruisci gli interventi'),
      text: t(
        'Use linked records and the activity history to reconstruct what happened and when.',
        'Le schede collegate e la cronologia aiutano a ricostruire gli interventi e le relative date.',
      ),
    },
    {
      chapter: t('Equipment', 'Macchinari'),
      target: 'machines',
      title: t('Compare machine cards', 'Confronta i macchinari'),
      text: t(
        'Switch from the table to cards for a quick check of each machine’s line, status and utilization.',
        'Passa dalla tabella alle schede per confrontare linea, stato e utilizzo delle macchine.',
      ),
    },
    {
      chapter: t('Equipment', 'Macchinari'),
      target: 'usage',
      title: t('Read a machine history', 'Consulta lo storico'),
      text: t(
        'The equipment record combines utilization with links to related work. Historical readings are illustrative.',
        'La scheda riunisce utilizzo e collegamenti agli interventi. Le letture storiche sono dimostrative.',
      ),
    },
    {
      chapter: t('Equipment', 'Macchinari'),
      target: 'sensors',
      title: t('Review operating conditions', 'Condizioni operative'),
      text: t(
        'Compare example temperature and vibration histories before checking the maintenance schedule.',
        'Confronta i grafici dimostrativi di temperatura e vibrazione prima di consultare la manutenzione.',
      ),
    },
    {
      chapter: t('Equipment', 'Macchinari'),
      target: 'schedule',
      title: t('Plan maintenance', 'Pianifica la manutenzione'),
      text: t(
        'Check the upcoming schedule alongside overdue jobs. Create work orders here to plan the next service.',
        'Controlla gli interventi previsti e quelli scaduti. Crea un ordine di lavoro per pianificare la prossima manutenzione.',
      ),
    },
    {
      chapter: t('Equipment', 'Macchinari'),
      target: 'service',
      title: t('Record a completed service', 'Consuntiva un intervento'),
      text: t(
        'Check the equipment and task, then record the actual hours when completing a maintenance order.',
        'Verifica attrezzatura e attività, quindi indica le ore effettive alla chiusura dell’ordine.',
      ),
    },
    {
      chapter: t('Equipment', 'Macchinari'),
      target: 'supplier',
      title: t('Evaluate a supplier', 'Valuta un fornitore'),
      text: t(
        'Weigh delivery performance against quality acceptance and check related defects before the next purchase.',
        'Confronta puntualità delle consegne e qualità accettata, poi verifica i difetti prima del prossimo acquisto.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'period',
      title: t('Choose the reporting window', 'Scegli il periodo'),
      text: t(
        'Choose 7, 30 or 90 days or all dates. Check the counts before downloading individual reports as CSV files.',
        'Scegli 7, 30 o 90 giorni oppure tutte le date. Controlla i conteggi prima di scaricare i singoli rapporti in CSV.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'performance',
      title: t('Compare output and quality', 'Produzione e qualità'),
      text: t(
        'Use production by line alongside inspection performance to check how quality varies with output.',
        'Affianca i volumi per linea ai risultati delle ispezioni per confrontare produttività e qualità.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'analysis',
      title: t('Look for repeat issues', 'Individua problemi ricorrenti'),
      text: t(
        'This report groups nonconformities by category. The quality team can compare recurring problems and select an area for investigation.',
        'Il rapporto raggruppa le non conformità per categoria per aiutare il team qualità a scegliere dove approfondire.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'machineReport',
      title: t('Review equipment use', 'Utilizzo degli impianti'),
      text: t(
        'Compare machine utilization with maintenance completion to prepare the next operations review.',
        'Confronta l’utilizzo dei macchinari con gli interventi conclusi per preparare la riunione operativa.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'supplierReport',
      title: t('Compare supplier quality', 'Confronta i fornitori'),
      text: t(
        'The supplier report puts quality results side by side for a purchasing review.',
        'Il rapporto affianca gli indicatori di qualità dei fornitori per la verifica con l’ufficio acquisti.',
      ),
    },
    {
      chapter: t('Workspace', 'Area di lavoro'),
      target: 'company',
      title: t('Set up the workspace', 'Configura l’area di lavoro'),
      text: t(
        'Update the company profile and choose the language and date format used by the team.',
        'Aggiorna il profilo aziendale e scegli lingua e formato delle date per il gruppo.',
      ),
    },
    {
      chapter: t('Workspace', 'Area di lavoro'),
      target: 'settings',
      title: t('Manage local preferences', 'Gestisci le preferenze'),
      text: t(
        'Adjust notifications here. Resetting local data requires confirmation and replaces local changes with the original examples.',
        'Regola le notifiche. Il ripristino richiede conferma e sostituisce le modifiche locali con i dati di esempio.',
      ),
    },
  ];
}

const english = stops(false),
  italian = stops(true);
export function ProductTour({
  it,
  visit,
  compact,
}: {
  it: boolean;
  visit: (step: Stop | null) => void;
  compact?: boolean;
}) {
  return (
    <GuidedTour
      compact={compact}
      name="FABXT"
      italian={it}
      visit={visit}
      steps={it ? italian : english}
      intro={
        it
          ? 'Segui un ordine dai reparti al controllo qualità o scegli una funzione per esplorare macchine, fornitori e rapporti.'
          : 'Follow a production order through quality control, or pick a feature above to explore equipment, suppliers and reports.'
      }
    />
  );
}
