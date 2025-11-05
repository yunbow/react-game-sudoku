import React from 'react';
import { Button } from '../../../../components/Button/Button';
import { Text } from '../../../../components/Text/Text';
import { ModalState } from '../../types';
import styles from './Modal.module.css';

interface ModalProps {
  modal: ModalState;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ modal, onClose }) => {
  const modalClasses = [
    styles.modal,
    modal.isOpen && styles.open
  ].filter(Boolean).join(' ');

  return (
    <div className={modalClasses}>
      <div className={styles.modalContent}>
        <Text variant="modalTitle">{modal.title}</Text>
        <Text variant="modalMessage">{modal.message}</Text>
        <Button className={styles.closeButton} onClick={onClose}>
          閉じる
        </Button>
      </div>
    </div>
  );
};