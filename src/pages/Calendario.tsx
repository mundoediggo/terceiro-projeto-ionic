import { IonDatetime, IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Calendario.css';

const Calendario: React.FC = () => {

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle className='titulo'>App Calendário (Mês)</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonDatetime presentation="date" showAdjacentDays={true} size='cover'></IonDatetime>
      <div className='calendario'></div>
    </IonPage>
  );
};

export default Calendario;
