from pydantic import BaseModel
from typing import List, Optional

class AgentHarness:
    """
    Harness Engineering module for the AI Agent.
    This class controls the context, defines specific tools, and provides
    the guardrails necessary for the LLM to process field data and generate
    consistent technical reports without hallucinating.
    """
    def __init__(self, model_name: str = "gemini-1.5-pro"):
        self.model_name = model_name
        self.system_prompt = self._build_system_prompt()
        
    def _build_system_prompt(self) -> str:
        return (
            "Eres un ingeniero experto en carpintería metálica. Tu tarea es "
            "evaluar los datos brutos recopilados in situ y estructurarlos "
            "en un informe técnico comercial altamente descriptivo, competente "
            "y profesional. Solo debes atenerte a los hechos proporcionados."
        )
        
    def execute(self, context_data: dict) -> str:
        # Aquí se orquestaría la llamada al LLM con validación estricta (Pydantic/Instructor)
        # por ahora, retornamos un mock
        return f"Informe evaluado correctamente para {context_data.get('product_type', 'Desconocido')}."
