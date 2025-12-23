import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Zap, Flame, Droplets, ArrowRight, Phone, MessageCircle, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Emergencia = () => {
    const [step, setStep] = useState<"classify" | "confirm" | "contact">("classify");
    const [selectedType, setSelectedType] = useState<string | null>(null);

    const emergencyTypes = [
        {
            id: "electric",
            icon: Zap,
            color: "text-amber-500",
            bg: "bg-amber-500/10",
            border: "border-amber-500/20 hover:border-amber-500/50",
            title: "Emergencia Eléctrica",
            desc: "Corte total, chispas, olor a quemado, riesgo de incendio."
        },
        {
            id: "gas",
            icon: Flame,
            color: "text-orange-600",
            bg: "bg-orange-600/10",
            border: "border-orange-600/20 hover:border-orange-600/50",
            title: "Fuga de Gas",
            desc: "Olor a gas, escape evidente, corte de suministro."
        },
        {
            id: "water",
            icon: Droplets,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
            border: "border-blue-500/20 hover:border-blue-500/50",
            title: "Emergencia Sanitaria",
            desc: "Rotura de matriz, inundación, pérdida grave de agua."
        },
        {
            id: "critical",
            icon: AlertTriangle,
            color: "text-red-600",
            bg: "bg-red-600/10",
            border: "border-red-600/20 hover:border-red-600/50",
            title: "Falla Crítica",
            desc: "Portón atascado, citofonía caída, falla en bombas."
        }
    ];

    const handleSelect = (id: string) => {
        setSelectedType(id);
        setStep("confirm");
    };

    const handleConfirm = () => {
        setStep("contact");
    };

    const currentType = emergencyTypes.find(t => t.id === selectedType);

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-red-500/5 pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 animate-pulse" />

            {/* Header / Exit */}
            <div className="absolute top-6 left-6 z-50">
                <Link to="/" className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors">
                    <span className="font-bold text-xl tracking-tighter">BEIZA<span className="text-primary">&</span>BEIZA</span>
                </Link>
            </div>

            <div className="absolute top-6 right-6 z-50">
                <Link to="/">
                    <Button variant="ghost" className="hover:bg-red-100/50 text-foreground/60 hover:text-red-600 gap-2">
                        <X className="h-5 w-5" />
                        <span className="hidden sm:inline">Salir del modo emergencia</span>
                    </Button>
                </Link>
            </div>

            <div className="w-full max-w-5xl z-10">

                {step === "classify" && (
                    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
                        <div className="text-center space-y-4">
                            <div className="inline-flex items-center justify-center p-3 rounded-full bg-red-100 text-red-600 mb-4 animate-pulse">
                                <AlertTriangle className="h-8 w-8" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                                Centro de Emergencias 24/7
                            </h1>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                Este canal es exclusivo para situaciones de riesgo o interrupción crítica de servicios.
                                Por favor, identifica tu emergencia.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                            {emergencyTypes.map((type) => (
                                <button
                                    key={type.id}
                                    onClick={() => handleSelect(type.id)}
                                    className={`flex flex-col items-center text-center p-6 md:p-8 rounded-xl border-2 transition-all duration-300 hover:scale-[1.02] bg-card shadow-sm ${type.border} group`}
                                >
                                    <div className={`p-4 rounded-full ${type.bg} ${type.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <type.icon className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-lg font-bold mb-2">{type.title}</h3>
                                    <p className="text-sm text-muted-foreground">{type.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === "confirm" && currentType && (
                    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-8 duration-500">
                        <div className="bg-card border-2 border-primary/10 rounded-2xl shadow-xl overflow-hidden">
                            <div className={`p-6 ${currentType.bg} border-b border-border flex items-center gap-4`}>
                                <div className={`p-3 rounded-full bg-background/50 ${currentType.color}`}>
                                    <currentType.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">{currentType.title}</h2>
                                    <p className="text-sm text-foreground/70">Protocolo de atención inmediata</p>
                                </div>
                            </div>

                            <div className="p-8 space-y-6">
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold flex items-center gap-2">
                                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                                        Uso responsable del servicio
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Estás a punto de solicitar atención de urgencia. Este servicio implica el movimiento inmediato de cuadrillas técnicas especializadas.
                                    </p>
                                    <div className="bg-muted/50 p-4 rounded-lg text-sm border-l-4 border-amber-500">
                                        <ul className="space-y-2 list-disc list-inside text-foreground/80">
                                            <li>Solo para situaciones que representen riesgo real o inoperatividad total.</li>
                                            <li>El uso indebido de este canal puede retrasar la atención de emergencias reales.</li>
                                            <li>Servicios regulares deben agendarse por los canales normales.</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="grid gap-4 pt-4">
                                    <Button
                                        size="lg"
                                        onClick={handleConfirm}
                                        className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/25 transition-all"
                                    >
                                        <CheckCircle2 className="mr-2 h-5 w-5" />
                                        Confirmo que es una emergencia real
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        onClick={() => setStep("classify")}
                                        className="w-full"
                                    >
                                        Volver a seleccionar
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === "contact" && currentType && (
                    <div className="max-w-2xl mx-auto text-center space-y-8 animate-in zoom-in-95 duration-500">
                        <div className="inline-flex items-center justify-center p-4 rounded-full bg-green-100 text-green-600 mb-4 ring-4 ring-green-50">
                            <Phone className="h-10 w-10 animate-bounce" />
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold">Atención Prioritaria Activada</h2>
                        <p className="text-xl text-muted-foreground">
                            Hemos habilitado nuestros canales directos para {currentType.title.toLowerCase()}.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                            <a
                                href="tel:+56978617592"
                                className="flex flex-col items-center justify-center p-6 bg-primary text-primary-foreground rounded-xl shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all group"
                            >
                                <Phone className="h-8 w-8 mb-3 group-hover:scale-110 transition-transform" />
                                <span className="text-2xl font-bold">Llamar Ahora</span>
                                <span className="text-sm opacity-90">+56 9 7861 7592</span>
                            </a>

                            <a
                                href="https://wa.me/56978617592?text=Tengo%20una%20emergencia%20de%20tipo%3A%20CRITICA.%20Solicito%20atenci%C3%B3n%20inmediata."
                                target="_blank"
                                rel="noreferrer"
                                className="flex flex-col items-center justify-center p-6 bg-[#25D366] text-white rounded-xl shadow-lg hover:shadow-xl hover:bg-[#25D366]/90 transition-all group"
                            >
                                <MessageCircle className="h-8 w-8 mb-3 group-hover:scale-110 transition-transform" />
                                <span className="text-2xl font-bold">WhatsApp Urgente</span>
                                <span className="text-sm opacity-90">Respuesta inmediata</span>
                            </a>
                        </div>

                        <p className="text-sm text-muted-foreground mt-8">
                            Nuestras cuadrillas están preparadas para asistir. Si no contestamos de inmediato, insiste o envía un WhatsApp.
                        </p>

                        <Button variant="link" onClick={() => setStep("classify")} className="text-muted-foreground mt-4">
                            Volver al inicio
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Emergencia;
