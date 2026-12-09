import { IonDatetime, IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
// import { useParams } from 'react-router';
import './Calendario.css';

const Calendario: React.FC = () => {
//   const { name = '' } = useParams<{ name: string }>();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Calendário</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonDatetime></IonDatetime>
      </IonContent>
    </IonPage>
  );
};

export default Calendario;
