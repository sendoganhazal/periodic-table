import { ElementData } from '@/types/periodic';

const API_BASE_URL = 'https://periodic-table-web-api-fjzo.onrender.com/api';

export const fetchPeriodicElements = async (): Promise<ElementData[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/Elements`, {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error(`API hatası: ${response.status} ${response.statusText}`);
    }

    const data: ElementData[] = await response.json();
    return data;
  } catch (error) {
    console.error('Elementler yüklenirken bir hata oluştu:', error);
    throw error;
  }
};

export const fetchElementByNumber = async (number: number): Promise<ElementData> => {
  try {
    const response = await fetch(`${API_BASE_URL}/Elements/${number}`, {
      cache: 'no-store'
    }); 

    if (!response.ok) {
      throw new Error(`API hatası: ${response.status} ${response.statusText}`);
    }

    const data: ElementData = await response.json();
    return data;
  } catch (error) {
    console.error('Element verileri yüklenirken bir hata oluştu:', error);
    throw error;
  }
};