import React, { useState, useRef } from 'react';
import { View, ScrollView, Text, Platform, StatusBar, StyleSheet, Alert, Image, TouchableOpacity } from 'react-native';
import SelectBox from './SelectBox';

const App = () => {
    const [region, setRegion] = useState(null); // null: Seçiniz, null: Şehir Merkezi, 1: İlçe, 2: Köy/Kırsal Bölge
    const [medicationType, setMedicationType] = useState(null);
    const [medicationFrequency, setMedicationFrequency] = useState(null);
    const [visitFrequency, setVisitFrequency] = useState(null);
    const [distance, setDistance] = useState(null);
    const [transport, setTransport] = useState(null);
    const [hospitalized, setHospitalized] = useState(null);
    const [hospitalDays, setHospitalDays] = useState(null);
    const [wasteDisposal, setWasteDisposal] = useState(null);
    const [carbonFootprint, setCarbonFootprint] = useState(null);
    const [openSelectBoxId, setOpenSelectBoxId] = useState(null);

    const clear = () => {
        setRegion(null)
        setMedicationType(null)
        setMedicationFrequency(null)
        setVisitFrequency(null)
        setDistance(null)
        setTransport(null)
        setHospitalized(null)
        setHospitalDays(null)
        setWasteDisposal(null)
        setCarbonFootprint(null)
        setOpenSelectBoxId(null)

    }
    const calculateCarbonFootprint = () => {
        
        // Eksik bilgi kontrolü
        if (
            region === null ||
            medicationType === null ||
            medicationFrequency === null ||
            visitFrequency === null ||
            distance === null ||
            transport === null ||
            hospitalized === null ||
            (hospitalized === null && hospitalDays === null) ||
            wasteDisposal === null
        ) {
            Alert.alert('Uyarı', 'Lütfen tüm bilgileri eksiksiz doldurun.');
            return;
        }
        
        // Ulaşım Kaynaklı Karbon Ayak İzi
        const distanceValues = [2.5, 7.5, 15, 25];
        const visitCounts = [52, 12, 6, 2];
        const transportEmissions = [0, 0.1, 0.2, 0.25];

        const distanceValue = distanceValues[distance];
        const visitCount = visitCounts[visitFrequency];
        const transportEmission = transportEmissions[transport];

        const transportFootprint = distanceValue * visitCount * transportEmission;

        // Hastane Kullanımı Kaynaklı Karbon Ayak İzi
        const hospitalDaysValues = [2, 5.5, 11, 15];
        const hospitalDaysValue = hospitalDaysValues[hospitalDays];
        const hospitalFootprint = hospitalized === 0 ? hospitalDaysValue * 10 : 0;

        // İlaç Atık Kaynaklı Karbon Ayak İzi
        const annualMedication = medicationType === 0 ? 12 : 4;
        const wasteEmissions = [1.0, 0.5, 0.3];
        const wasteEmission = wasteEmissions[wasteDisposal];

        const wasteFootprint = annualMedication * wasteEmission;

        // Toplam Karbon Ayak İzi
        const totalFootprint = transportFootprint + hospitalFootprint + wasteFootprint;
        setCarbonFootprint(totalFootprint.toFixed(2));
        
    };

    const handleToggleSelectBox = (id) => {
        if (openSelectBoxId === id) {
            setOpenSelectBoxId(null);
        } else {
            setOpenSelectBoxId(id);

        }        
    };

    return (
        <View>
            <ScrollView
                style={{ backgroundColor: '#f0f0f0'}}

                contentContainerStyle={styles.container}
            >
                {Platform.OS === 'ios' ? (
                    <View style={{ height: 55, color: '#fff' }} barStyle="light-content" />
                ) : <StatusBar style={{backgroundColor:'black'}} />}

                <Image
                    style={styles.logo}
                    source={require("./img/logo.png")}
                />
                <Text style={styles.head}>Kişisel Karbon Ayak İzi Hesaplayıcı</Text>

                <Text style={styles.sectionTitle}>1. Temel Kullanıcı Bilgileri</Text>
                <Text>Yaşadığınız bölge:</Text>
                <SelectBox
                    options={['Şehir Merkezi', 'İlçe', 'Köy/Kırsal Bölge']}
                    onSelect={(index) => setRegion(index)}
                    selectedIndex={region}
                    isOpen={openSelectBoxId === 'region'}
                    onToggle={() => handleToggleSelectBox('region')}
                />

                <Text>Kullandığınız antipsikotik ilaç türü:</Text>
                <SelectBox
                    options={['Oral (Ağızdan alınan tablet/kapsül)', 'Enjektabl (Uzun etkili iğne)']}
                    onSelect={(index) => setMedicationType(index)}
                    selectedIndex={medicationType}
                    isOpen={openSelectBoxId === 'medicationType'}
                    onToggle={() => handleToggleSelectBox('medicationType')}
                />

                <Text>İlacınızı ne sıklıkla kullanıyorsunuz?</Text>
                <SelectBox
                    options={['Günlük (Oral ilaçlar için)', '2 haftada bir (Enjektabl ilaçlar için)', 'Aylık (Enjektabl ilaçlar için)', '3 ayda bir (Enjektabl ilaçlar için)']}
                    onSelect={(index) => setMedicationFrequency(index)}
                    selectedIndex={medicationFrequency}
                    isOpen={openSelectBoxId === 'medicationFrequency'}
                    onToggle={() => handleToggleSelectBox('medicationFrequency')}
                />

                <Text style={styles.sectionTitle}>2. Ulaşım (Hastane & Eczane Ziyaretleri)</Text>
                <Text>İlaç almak için hastaneye veya eczaneye ne sıklıkla gidiyorsunuz?</Text>
                <SelectBox
                    options={['Her hafta', 'Ayda bir', '2-3 ayda bir', '6 ayda bir veya daha seyrek']}
                    onSelect={(index) => setVisitFrequency(index)}
                    selectedIndex={visitFrequency}
                    isOpen={openSelectBoxId === 'visitFrequency'}
                    onToggle={() => handleToggleSelectBox('visitFrequency')}
                />

                <Text>Hastane veya eczane size kaç km uzaklıkta?</Text>
                <SelectBox
                    options={['0-5 km', '5-10 km', '10-20 km', '20 km’den fazla']}
                    onSelect={(index) => setDistance(index)}
                    selectedIndex={distance}
                    isOpen={openSelectBoxId === 'distance'}
                    onToggle={() => handleToggleSelectBox('distance')}
                />

                <Text>İlaç almak için hangi ulaşım aracını kullanıyorsunuz?</Text>
                <SelectBox
                    options={['Yürüyerek (0 kg CO₂)', 'Toplu taşıma (0.1 kg CO₂/km)', 'Özel araç (0.2 kg CO₂/km)', 'Taksi (0.25 kg CO₂/km)']}
                    onSelect={(index) => setTransport(index)}
                    selectedIndex={transport}
                    isOpen={openSelectBoxId === 'transport'}
                    onToggle={() => handleToggleSelectBox('transport')}
                />

                <Text style={styles.sectionTitle}>3. Hastane Kullanımı</Text>
                <Text>Son 1 yılda ilaç kullanımı nedeniyle hastaneye yatış yaptınız mı?</Text>
                <SelectBox
                    options={['Evet', 'Hayır']}
                    onSelect={(index) => setHospitalized(index)}
                    selectedIndex={hospitalized}
                    isOpen={openSelectBoxId === 'hospitalized'}
                    onToggle={() => handleToggleSelectBox('hospitalized')}
                />

                {hospitalized === 0 && (
                    <>
                        <Text>Hastanede kaç gün kaldınız?</Text>
                        <SelectBox
                            options={['1-3 gün', '4-7 gün', '8-14 gün', '15 günden fazla']}
                            onSelect={(index) => setHospitalDays(index)}
                            selectedIndex={hospitalDays}
                            isOpen={openSelectBoxId === 'hospitalDays'}
                            onToggle={() => handleToggleSelectBox('hospitalDays')}
                        />
                    </>
                )}

                <Text style={styles.sectionTitle}>4. İlaç Ambalajı ve Atık Yönetimi</Text>
                <Text>İlaç ambalajlarını nasıl atıyorsunuz?</Text>
                <SelectBox
                    options={['Çöpe atıyorum (1.0 kg CO₂/yıl)', 'Geri dönüşüm kutusuna koyuyorum (0.5 kg CO₂/yıl)', 'Eczaneye veya hastaneye teslim ediyorum (0.3 kg CO₂/yıl)']}
                    onSelect={(index) => setWasteDisposal(index)}
                    selectedIndex={wasteDisposal}
                    isOpen={openSelectBoxId === 'wasteDisposal'}
                    onToggle={() => handleToggleSelectBox('wasteDisposal')}
                />

                {carbonFootprint === null? 
                <View style={styles.resultContainer}>
                    <Text style={styles.resultTitle}>Bilgileri temizlemek için </Text>
                    <Text style={styles.resultText}>Temizle butonuna basabilirsiniz.</Text>
                </View>
                : (
                    <View style={styles.resultContainer}>
                        <Text style={styles.resultTitle}>Kişisel Karbon Ayak İzi Skoru</Text>
                        <Text style={styles.resultText}>Toplam Yıllık Karbon Ayak İzi: {carbonFootprint} kg CO₂</Text>
                    </View>
                )}
                <View style={{flexDirection:'row', alignSelf:'center'}}>
                    <TouchableOpacity style={[styles.buton, styles.or]} onPress={clear}>
                        <Text style={{ color: '#fff', alignSelf: 'center' }}>
                            Temizle
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.buton, styles.gr]} onPress={calculateCarbonFootprint}>
                        <Text style={{ color: '#fff', alignSelf: 'center' }}>
                            Hesapla
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    buton: {
        width:'40%', 
        alignSelf: 'center', 
        height: 40, 
        borderRadius: 10, 
        padding: 10,
        margin:20
    },
    gr:{
        backgroundColor: 'green', 
    },
    or:{
        backgroundColor: 'orange', 
    },
    container: {
        padding: 20,
    },
    logo: {
        width: 150,
        height: 35,
    },
    head: {
        paddingTop: 5,
        fontSize: 16,
        marginBottom: 10
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10,
    },
    resultContainer: {
        borderRadius: 10, 
        borderWidth:1,
        marginTop: 20,
        marginBottom: 20,
        padding: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
    },
    resultTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    resultText: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 10,
    },
});

export default App;