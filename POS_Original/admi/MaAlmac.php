<?php

namespace Admi;

/**
 * MaAlmac
 *
 * @Table(name="ma_almac")
 * @Entity
 */
class MaAlmac
{
    public function getASClassName()
    {
        return 'Admi.MaAlmac';
    }

    /**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=3, nullable=false)
     * @Id
     */
    public $clave;
    
    /**
     * @var string $descri
     *
     * @Column(name="descri", type="string", length=30, nullable=true)
     */
    public $descri;

    /**
     * @var string $domici
     *
     * @Column(name="domici", type="string", length=40, nullable=true)
     */
    public $domici;

    /**
     * @var string $coloni
     *
     * @Column(name="coloni", type="string", length=30, nullable=true)
     */
    public $coloni;
    
    /**
     * @var string $ciudad
     *
     * @Column(name="ciudad", type="string", length=30, nullable=true)
     */
    public $ciudad;

    /**
     * @var string $munici
     *
     * @Column(name="munici", type="string", length=3, nullable=true)
     */
    public $munici;

    /**
     * @var string $estado
     *
     * @Column(name="estado", type="string", length=3, nullable=true)
     */
    public $estado;

    /**
     * @var string $pais
     *
     * @Column(name="pais", type="string", length=3, nullable=true)
     */
    public $pais;

    /**
     * @var string $codpos
     *
     * @Column(name="codpos", type="string", length=5, nullable=true)
     */
    public $codpos;
    
    /**
     * @var string $telef1
     *
     * @Column(name="telef1", type="string", length=15, nullable=true)
     */
    public $telef1;

    /**
     * @var string $telef2
     *
     * @Column(name="telef2", type="string", length=15, nullable=true)
     */
    public $telef2;

    /**
     * @var string $encarg
     *
     * @Column(name="encarg", type="string", length=40, nullable=true)
     */
    public $encarg;

    /**
     * @var decimal $entMes1
     *
     * @Column(name="ent_mes1", type="decimal", nullable=true)
     */
    public $entMes1;

    /**
     * @var decimal $entMes2
     *
     * @Column(name="ent_mes2", type="decimal", nullable=true)
     */
    public $entMes2;

    /**
     * @var decimal $entMes3
     *
     * @Column(name="ent_mes3", type="decimal", nullable=true)
     */
    public $entMes3;

    /**
     * @var decimal $entMes4
     *
     * @Column(name="ent_mes4", type="decimal", nullable=true)
     */
    public $entMes4;

    /**
     * @var decimal $entMes5
     *
     * @Column(name="ent_mes5", type="decimal", nullable=true)
     */
    public $entMes5;

    /**
     * @var decimal $entMes6
     *
     * @Column(name="ent_mes6", type="decimal", nullable=true)
     */
    public $entMes6;

    /**
     * @var decimal $entMes7
     *
     * @Column(name="ent_mes7", type="decimal", nullable=true)
     */
    public $entMes7;

    /**
     * @var decimal $entMes8
     *
     * @Column(name="ent_mes8", type="decimal", nullable=true)
     */
    public $entMes8;

    /**
     * @var decimal $entMes9
     *
     * @Column(name="ent_mes9", type="decimal", nullable=true)
     */
    public $entMes9;

    /**
     * @var decimal $entMes10
     *
     * @Column(name="ent_mes10", type="decimal", nullable=true)
     */
    public $entMes10;

    /**
     * @var decimal $entMes11
     *
     * @Column(name="ent_mes11", type="decimal", nullable=true)
     */
    public $entMes11;

    /**
     * @var decimal $entMes12
     *
     * @Column(name="ent_mes12", type="decimal", nullable=true)
     */
    public $entMes12;

    /**
     * @var decimal $salMes1
     *
     * @Column(name="sal_mes1", type="decimal", nullable=true)
     */
    public $salMes1;

    /**
     * @var decimal $salMes2
     *
     * @Column(name="sal_mes2", type="decimal", nullable=true)
     */
    public $salMes2;

    /**
     * @var decimal $salMes3
     *
     * @Column(name="sal_mes3", type="decimal", nullable=true)
     */
    public $salMes3;

    /**
     * @var decimal $salMes4
     *
     * @Column(name="sal_mes4", type="decimal", nullable=true)
     */
    public $salMes4;

    /**
     * @var decimal $salMes5
     *
     * @Column(name="sal_mes5", type="decimal", nullable=true)
     */
    public $salMes5;

    /**
     * @var decimal $salMes6
     *
     * @Column(name="sal_mes6", type="decimal", nullable=true)
     */
    public $salMes6;

    /**
     * @var decimal $salMes7
     *
     * @Column(name="sal_mes7", type="decimal", nullable=true)
     */
    public $salMes7;

    /**
     * @var decimal $salMes8
     *
     * @Column(name="sal_mes8", type="decimal", nullable=true)
     */
    public $salMes8;

    /**
     * @var decimal $salMes9
     *
     * @Column(name="sal_mes9", type="decimal", nullable=true)
     */
    public $salMes9;

    /**
     * @var decimal $salMes10
     *
     * @Column(name="sal_mes10", type="decimal", nullable=true)
     */
    public $salMes10;

    /**
     * @var decimal $salMes11
     *
     * @Column(name="sal_mes11", type="decimal", nullable=true)
     */
    public $salMes11;

    /**
     * @var decimal $salMes12
     *
     * @Column(name="sal_mes12", type="decimal", nullable=true)
     */
    public $salMes12;

    /**
     * @var string $cveCta
     *
     * @Column(name="cve_cta", type="string", length=30, nullable=true)
     */
    public $cveCta;

    /**
     * Set clave
     *
     * @param string $clave
     */
    public function setClave($clave)
    {
        $this->clave = $clave;
    }

    /**
     * Get clave
     *
     * @return string $clave
     */
    public function getClave()
    {
        return $this->clave;
    }

    /**
     * Set descri
     *
     * @param string $descri
     */
    public function setDescri($descri)
    {
        $this->descri = $descri;
    }

    /**
     * Get descri
     *
     * @return string $descri
     */
    public function getDescri()
    {
        return $this->descri;
    }

    /**
     * Set domici
     *
     * @param string $domici
     */
    public function setDomici($domici)
    {
        $this->domici = $domici;
    }

    /**
     * Get domici
     *
     * @return string $domici
     */
    public function getDomici()
    {
        return $this->domici;
    }

    /**
     * Set coloni
     *
     * @param string $coloni
     */
    public function setColoni($coloni)
    {
    	$this->coloni = $coloni;
    }
    
    /**
     * Get coloni
     *
     * @return string $coloni
     */
    public function getColoni()
    {
    	return $this->coloni;
    }
    
    /**
     * Set ciudad
     *
     * @param string $ciudad
     */
    public function setCiudad($ciudad)
    {
        $this->ciudad = $ciudad;
    }

    /**
     * Get ciudad
     *
     * @return string $ciudad
     */
    public function getCiudad()
    {
        return $this->ciudad;
    }

    /**
     * Set munici
     *
     * @param string $munici
     */
    public function setMunici($munici)
    {
        $this->munici = $munici;
    }

    /**
     * Get munici
     *
     * @return string $munici
     */
    public function getMunici()
    {
        return $this->munici;
    }

    /**
     * Set estado
     *
     * @param string $estado
     */
    public function setEstado($estado)
    {
        $this->estado = $estado;
    }

    /**
     * Get estado
     *
     * @return string $estado
     */
    public function getEstado()
    {
        return $this->estado;
    }

    /**
     * Set pais
     *
     * @param string $pais
     */
    public function setPais($pais)
    {
        $this->pais = $pais;
    }

    /**
     * Get pais
     *
     * @return string $pais
     */
    public function getPais()
    {
        return $this->pais;
    }

    /**
     * Set codpos
     *
     * @param string $codpos
     */
    public function setCodpos($codpos)
    {
    	$this->codpos = $codpos;
    }
    
    /**
     * Get codpos
     *
     * @return string $codpos
     */
    public function getCodpos()
    {
    	return $this->codpos;
    }
    
    /**
     * Set telef1
     *
     * @param string $telef1
     */
    public function setTelef1($telef1)
    {
        $this->telef1 = $telef1;
    }

    /**
     * Get telef1
     *
     * @return string $telef1
     */
    public function getTelef1()
    {
        return $this->telef1;
    }

    /**
     * Set telef2
     *
     * @param string $telef2
     */
    public function setTelef2($telef2)
    {
        $this->telef2 = $telef2;
    }

    /**
     * Get telef2
     *
     * @return string $telef2
     */
    public function getTelef2()
    {
        return $this->telef2;
    }

    /**
     * Set encarg
     *
     * @param string $encarg
     */
    public function setEncarg($encarg)
    {
        $this->encarg = $encarg;
    }

    /**
     * Get encarg
     *
     * @return string $encarg
     */
    public function getEncarg()
    {
        return $this->encarg;
    }

    /**
     * Set entMes1
     *
     * @param decimal $entMes1
     */
    public function setEntMes1($entMes1)
    {
        $this->entMes1 = $entMes1;
    }

    /**
     * Get entMes1
     *
     * @return decimal $entMes1
     */
    public function getEntMes1()
    {
        return $this->entMes1;
    }

    /**
     * Set entMes2
     *
     * @param decimal $entMes2
     */
    public function setEntMes2($entMes2)
    {
        $this->entMes2 = $entMes2;
    }

    /**
     * Get entMes2
     *
     * @return decimal $entMes2
     */
    public function getEntMes2()
    {
        return $this->entMes2;
    }

    /**
     * Set entMes3
     *
     * @param decimal $entMes3
     */
    public function setEntMes3($entMes3)
    {
        $this->entMes3 = $entMes3;
    }

    /**
     * Get entMes3
     *
     * @return decimal $entMes3
     */
    public function getEntMes3()
    {
        return $this->entMes3;
    }

    /**
     * Set entMes4
     *
     * @param decimal $entMes4
     */
    public function setEntMes4($entMes4)
    {
        $this->entMes4 = $entMes4;
    }

    /**
     * Get entMes4
     *
     * @return decimal $entMes4
     */
    public function getEntMes4()
    {
        return $this->entMes4;
    }

    /**
     * Set entMes5
     *
     * @param decimal $entMes5
     */
    public function setEntMes5($entMes5)
    {
        $this->entMes5 = $entMes5;
    }

    /**
     * Get entMes5
     *
     * @return decimal $entMes5
     */
    public function getEntMes5()
    {
        return $this->entMes5;
    }

    /**
     * Set entMes6
     *
     * @param decimal $entMes6
     */
    public function setEntMes6($entMes6)
    {
        $this->entMes6 = $entMes6;
    }

    /**
     * Get entMes6
     *
     * @return decimal $entMes6
     */
    public function getEntMes6()
    {
        return $this->entMes6;
    }

    /**
     * Set entMes7
     *
     * @param decimal $entMes7
     */
    public function setEntMes7($entMes7)
    {
        $this->entMes7 = $entMes7;
    }

    /**
     * Get entMes7
     *
     * @return decimal $entMes7
     */
    public function getEntMes7()
    {
        return $this->entMes7;
    }

    /**
     * Set entMes8
     *
     * @param decimal $entMes8
     */
    public function setEntMes8($entMes8)
    {
        $this->entMes8 = $entMes8;
    }

    /**
     * Get entMes8
     *
     * @return decimal $entMes8
     */
    public function getEntMes8()
    {
        return $this->entMes8;
    }

    /**
     * Set entMes9
     *
     * @param decimal $entMes9
     */
    public function setEntMes9($entMes9)
    {
        $this->entMes9 = $entMes9;
    }

    /**
     * Get entMes9
     *
     * @return decimal $entMes9
     */
    public function getEntMes9()
    {
        return $this->entMes9;
    }

    /**
     * Set entMes10
     *
     * @param decimal $entMes10
     */
    public function setEntMes10($entMes10)
    {
        $this->entMes10 = $entMes10;
    }

    /**
     * Get entMes10
     *
     * @return decimal $entMes10
     */
    public function getEntMes10()
    {
        return $this->entMes10;
    }

    /**
     * Set entMes11
     *
     * @param decimal $entMes11
     */
    public function setEntMes11($entMes11)
    {
        $this->entMes11 = $entMes11;
    }

    /**
     * Get entMes11
     *
     * @return decimal $entMes11
     */
    public function getEntMes11()
    {
        return $this->entMes11;
    }

    /**
     * Set entMes12
     *
     * @param decimal $entMes12
     */
    public function setEntMes12($entMes12)
    {
        $this->entMes12 = $entMes12;
    }

    /**
     * Get entMes12
     *
     * @return decimal $entMes12
     */
    public function getEntMes12()
    {
        return $this->entMes12;
    }

    /**
     * Set salMes1
     *
     * @param decimal $salMes1
     */
    public function setSalMes1($salMes1)
    {
        $this->salMes1 = $salMes1;
    }

    /**
     * Get salMes1
     *
     * @return decimal $salMes1
     */
    public function getSalMes1()
    {
        return $this->salMes1;
    }

    /**
     * Set salMes2
     *
     * @param decimal $salMes2
     */
    public function setSalMes2($salMes2)
    {
        $this->salMes2 = $salMes2;
    }

    /**
     * Get salMes2
     *
     * @return decimal $salMes2
     */
    public function getSalMes2()
    {
        return $this->salMes2;
    }

    /**
     * Set salMes3
     *
     * @param decimal $salMes3
     */
    public function setSalMes3($salMes3)
    {
        $this->salMes3 = $salMes3;
    }

    /**
     * Get salMes3
     *
     * @return decimal $salMes3
     */
    public function getSalMes3()
    {
        return $this->salMes3;
    }

    /**
     * Set salMes4
     *
     * @param decimal $salMes4
     */
    public function setSalMes4($salMes4)
    {
        $this->salMes4 = $salMes4;
    }

    /**
     * Get salMes4
     *
     * @return decimal $salMes4
     */
    public function getSalMes4()
    {
        return $this->salMes4;
    }

    /**
     * Set salMes5
     *
     * @param decimal $salMes5
     */
    public function setSalMes5($salMes5)
    {
        $this->salMes5 = $salMes5;
    }

    /**
     * Get salMes5
     *
     * @return decimal $salMes5
     */
    public function getSalMes5()
    {
        return $this->salMes5;
    }

    /**
     * Set salMes6
     *
     * @param decimal $salMes6
     */
    public function setSalMes6($salMes6)
    {
        $this->salMes6 = $salMes6;
    }

    /**
     * Get salMes6
     *
     * @return decimal $salMes6
     */
    public function getSalMes6()
    {
        return $this->salMes6;
    }

    /**
     * Set salMes7
     *
     * @param decimal $salMes7
     */
    public function setSalMes7($salMes7)
    {
        $this->salMes7 = $salMes7;
    }

    /**
     * Get salMes7
     *
     * @return decimal $salMes7
     */
    public function getSalMes7()
    {
        return $this->salMes7;
    }

    /**
     * Set salMes8
     *
     * @param decimal $salMes8
     */
    public function setSalMes8($salMes8)
    {
        $this->salMes8 = $salMes8;
    }

    /**
     * Get salMes8
     *
     * @return decimal $salMes8
     */
    public function getSalMes8()
    {
        return $this->salMes8;
    }

    /**
     * Set salMes9
     *
     * @param decimal $salMes9
     */
    public function setSalMes9($salMes9)
    {
        $this->salMes9 = $salMes9;
    }

    /**
     * Get salMes9
     *
     * @return decimal $salMes9
     */
    public function getSalMes9()
    {
        return $this->salMes9;
    }

    /**
     * Set salMes10
     *
     * @param decimal $salMes10
     */
    public function setSalMes10($salMes10)
    {
        $this->salMes10 = $salMes10;
    }

    /**
     * Get salMes10
     *
     * @return decimal $salMes10
     */
    public function getSalMes10()
    {
        return $this->salMes10;
    }

    /**
     * Set salMes11
     *
     * @param decimal $salMes11
     */
    public function setSalMes11($salMes11)
    {
        $this->salMes11 = $salMes11;
    }

    /**
     * Get salMes11
     *
     * @return decimal $salMes11
     */
    public function getSalMes11()
    {
        return $this->salMes11;
    }

    /**
     * Set salMes12
     *
     * @param decimal $salMes12
     */
    public function setSalMes12($salMes12)
    {
        $this->salMes12 = $salMes12;
    }

    /**
     * Get salMes12
     *
     * @return decimal $salMes12
     */
    public function getSalMes12()
    {
        return $this->salMes12;
    }

    /**
     * Set cveCta
     *
     * @param string $cveCta
     */
    public function setCveCta($cveCta)
    {
        $this->cveCta = $cveCta;
    }

    /**
     * Get cveCta
     *
     * @return string $cveCta
     */
    public function getCveCta()
    {
        return $this->cveCta;
    }
}